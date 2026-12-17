import express from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { requireAdminAuth } from '../middleware/authMiddleware.js';
import { Lead } from '../models/Lead.js';
import { SiteConfig } from '../models/SiteConfig.js';
import { Program } from '../models/Program.js';
import { StudentProject } from '../models/StudentProject.js';
import { ActivityPhoto } from '../models/ActivityPhoto.js';
import { Faq } from '../models/Faq.js';
import { createCrudRouter } from './crudRouter.js';
import { sendLeadNotificationEmail, sendTestEmail } from '../services/emailService.js';
import { syncLeadToGoogleSheets } from '../services/sheetsService.js';
import { generateLeadsExcelBuffer, generateLeadsCsvString } from '../services/exportService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.png';
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9-_]/g, '-')
      .slice(0, 40);
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) {
      return cb(new Error('Chỉ hỗ trợ tệp ảnh JPG, PNG, WEBP, SVG hoặc GIF (tối đa 5MB).'));
    }
    return cb(null, true);
  },
});

const router = express.Router();
router.use(requireAdminAuth);

function maskConfigForAdmin(configDoc) {
  if (!configDoc) return null;
  const clone = JSON.parse(JSON.stringify(configDoc));
  if (clone.notifications?.smtpPass) {
    clone.notifications.smtpPass = '********';
  }
  return clone;
}

router.get('/dashboard', async (_req, res, next) => {
  try {
    const [totalLeads, newLeads, trialScheduled, enrolled, failedEmails, unconfiguredEmails] =
      await Promise.all([
        Lead.countDocuments(),
        Lead.countDocuments({ status: 'new' }),
        Lead.countDocuments({ status: 'trial_scheduled' }),
        Lead.countDocuments({ status: 'enrolled' }),
        Lead.countDocuments({ emailStatus: 'failed' }),
        Lead.countDocuments({ emailStatus: 'unconfigured' }),
      ]);

    res.json({
      stats: {
        totalLeads,
        newLeads,
        trialScheduled,
        enrolled,
        failedEmails,
        unconfiguredEmails,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/leads', async (req, res, next) => {
  try {
    const { search = '', status = '', emailStatus = '', page = '1', limit = '50' } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (emailStatus) filter.emailStatus = emailStatus;
    if (search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { parentName: regex },
        { phone: regex },
        { studentName: regex },
        { programInterest: regex },
      ];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(200, Math.max(1, Number(limit) || 50));

    const [items, total] = await Promise.all([
      Lead.find(filter)
        .sort({ submittedAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Lead.countDocuments(filter),
    ]);

    res.json({ items, total, page: pageNum, limit: limitNum });
  } catch (error) {
    next(error);
  }
});

router.patch('/leads/:id', async (req, res, next) => {
  try {
    const update = {};
    if (req.body.status !== undefined) update.status = req.body.status;
    if (req.body.notes !== undefined) update.notes = String(req.body.notes);

    const updated = await Lead.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ message: 'Không tìm thấy thông tin khách hàng.' });
    }
    return res.json({ item: updated });
  } catch (error) {
    return next(error);
  }
});

router.delete('/leads/:id', async (req, res, next) => {
  try {
    const deleted = await Lead.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Không tìm thấy khách hàng để xóa.' });
    }
    return res.json({ deleted: true });
  } catch (error) {
    return next(error);
  }
});

router.post('/leads/:id/resend-email', async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Không tìm thấy khách hàng.' });
    }
    const result = await sendLeadNotificationEmail(lead);
    const updated = await Lead.findById(req.params.id).lean();
    return res.json({ result, item: updated });
  } catch (error) {
    return next(error);
  }
});

router.post('/leads/:id/sync-sheet', async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Không tìm thấy khách hàng.' });
    }
    const result = await syncLeadToGoogleSheets(lead);
    const updated = await Lead.findById(req.params.id).lean();
    return res.json({ result, item: updated });
  } catch (error) {
    return next(error);
  }
});

router.get('/leads/export', async (req, res, next) => {
  try {
    const format = String(req.query.format || 'xlsx').toLowerCase();
    const status = String(req.query.status || '');
    const filter = status ? { status } : {};

    const leads = await Lead.find(filter).sort({ submittedAt: -1 }).lean();
    const dateStamp = new Date().toISOString().slice(0, 10);

    if (format === 'csv') {
      const csv = generateLeadsCsvString(leads);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="mindx-can-tho-leads-${dateStamp}.csv"`
      );
      return res.send(csv);
    }

    const buffer = await generateLeadsExcelBuffer(leads);
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="mindx-can-tho-leads-${dateStamp}.xlsx"`
    );
    return res.send(Buffer.from(buffer));
  } catch (error) {
    return next(error);
  }
});

router.get('/config', async (_req, res, next) => {
  try {
    const config = await SiteConfig.findOne({ key: 'main' }).lean();
    res.json({ config: maskConfigForAdmin(config) });
  } catch (error) {
    next(error);
  }
});

router.put('/config', async (req, res, next) => {
  try {
    const existing = await SiteConfig.findOne({ key: 'main' });
    if (!existing) {
      const created = await SiteConfig.create({ key: 'main', ...req.body });
      return res.json({ config: maskConfigForAdmin(created.toObject()) });
    }

    const incoming = req.body || {};
    if (incoming.notifications?.smtpPass === '********') {
      incoming.notifications.smtpPass = existing.notifications?.smtpPass || '';
    }

    const mergedSections = [
      'brand',
      'hero',
      'intro',
      'whyChoose',
      'leadForm',
      'contact',
      'notifications',
      'tracking',
      'seo',
      'legal',
    ];

    for (const key of mergedSections) {
      if (incoming[key] && typeof incoming[key] === 'object') {
        existing[key] = {
          ...(existing[key]?.toObject ? existing[key].toObject() : existing[key]),
          ...incoming[key],
        };
      }
    }

    await existing.save();
    return res.json({ config: maskConfigForAdmin(existing.toObject()) });
  } catch (error) {
    return next(error);
  }
});

router.post('/test-email', async (req, res, next) => {
  try {
    const result = await sendTestEmail(req.body?.recipientEmail);
    return res.json({
      message: `Đã gửi email kiểm tra thành công tới ${result.sentTo}.`,
      ...result,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Vui lòng chọn tệp ảnh hợp lệ.' });
  }
  return res.status(201).json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
  });
});

router.use('/programs', createCrudRouter(Program));
router.use('/projects', createCrudRouter(StudentProject));
router.use('/activities', createCrudRouter(ActivityPhoto));
router.use('/faqs', createCrudRouter(Faq));

export default router;
