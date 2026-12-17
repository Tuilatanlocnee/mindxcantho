import express from 'express';
import rateLimit from 'express-rate-limit';
import { SiteConfig } from '../models/SiteConfig.js';
import { Program } from '../models/Program.js';
import { StudentProject } from '../models/StudentProject.js';
import { ActivityPhoto } from '../models/ActivityPhoto.js';
import { Faq } from '../models/Faq.js';
import { Lead, PROGRAM_INTEREST_OPTIONS, NEED_OPTIONS } from '../models/Lead.js';
import { createSpamChallenge, verifySpamCheck, hashClientIp } from '../services/antiSpamService.js';
import { sendLeadNotificationEmail } from '../services/emailService.js';
import { syncLeadToGoogleSheets } from '../services/sheetsService.js';

const router = express.Router();

const leadSubmitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Bạn đã gửi quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau vài phút hoặc liên hệ hotline MindX Cần Thơ.',
  },
});

function sanitizePublicConfig(configDoc) {
  if (!configDoc) return null;
  const { notifications, ...rest } = configDoc;
  return {
    ...rest,
    hasLeadEmailConfigured: Boolean(
      notifications?.leadRecipientEmail &&
        !notifications.leadRecipientEmail.includes('[Chờ') &&
        notifications.smtpHost
    ),
  };
}

function normalizePhone(rawPhone) {
  return String(rawPhone || '').replace(/[\s.-]/g, '').trim();
}

function isValidVietnamPhone(normalized) {
  return /^(0|\+?84)[0-9]{8,10}$/.test(normalized);
}

router.get('/site-data', async (_req, res, next) => {
  try {
    const [config, programs, projects, activities, faqs] = await Promise.all([
      SiteConfig.findOne({ key: 'main' }).lean(),
      Program.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      StudentProject.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      ActivityPhoto.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Faq.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    res.json({
      config: sanitizePublicConfig(config),
      programs,
      projects,
      activities,
      faqs,
      formOptions: {
        programInterest: PROGRAM_INTEREST_OPTIONS,
        need: NEED_OPTIONS,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/spam-challenge', (_req, res) => {
  const challenge = createSpamChallenge();
  res.json(challenge);
});

router.post('/leads', leadSubmitLimiter, async (req, res, next) => {
  try {
    const {
      parentName,
      phone,
      studentName,
      studentAgeOrBirthYear,
      programInterest,
      need,
      consentAccepted,
      website,
      challengeToken,
      challengeAnswer,
      tracking,
    } = req.body || {};

    // Anti-spam verification
    const spamCheck = verifySpamCheck({ website, challengeToken, challengeAnswer });
    if (!spamCheck.ok) {
      return res.status(400).json({
        message: spamCheck.reason,
        refreshChallenge: true,
      });
    }

    const cleanParent = String(parentName || '').trim();
    const cleanPhone = normalizePhone(phone);
    const cleanStudent = String(studentName || '').trim();
    const cleanAge = String(studentAgeOrBirthYear || '').trim();

    if (!cleanParent || cleanParent.length < 2) {
      return res.status(400).json({ message: 'Vui lòng nhập họ và tên phụ huynh.' });
    }
    if (!isValidVietnamPhone(cleanPhone)) {
      return res.status(400).json({
        message: 'Số điện thoại chưa đúng định dạng (ví dụ: 0912345678).',
      });
    }
    if (!cleanStudent || cleanStudent.length < 2) {
      return res.status(400).json({ message: 'Vui lòng nhập họ và tên học viên.' });
    }
    if (!cleanAge) {
      return res.status(400).json({ message: 'Vui lòng nhập năm sinh hoặc độ tuổi của học viên.' });
    }
    if (!PROGRAM_INTEREST_OPTIONS.includes(programInterest)) {
      return res.status(400).json({ message: 'Vui lòng chọn chương trình quan tâm hợp lệ.' });
    }
    if (!NEED_OPTIONS.includes(need)) {
      return res.status(400).json({ message: 'Vui lòng chọn nhu cầu tư vấn hợp lệ.' });
    }
    if (consentAccepted !== true) {
      return res.status(400).json({
        message: 'Vui lòng đồng ý với Chính sách bảo vệ và xử lý dữ liệu cá nhân để tiếp tục.',
      });
    }

    // Duplicate guard within 2 minutes for identical phone + program
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const duplicate = await Lead.findOne({
      phone: cleanPhone,
      programInterest,
      submittedAt: { $gte: twoMinutesAgo },
    }).lean();

    const config = await SiteConfig.findOne({ key: 'main' }).lean();
    const successMessage =
      config?.leadForm?.successMessage ||
      'Cảm ơn Ba/Mẹ đã quan tâm đến MindX Cần Thơ! Thông tin đã được ghi nhận. Đội ngũ tư vấn sẽ liên hệ hỗ trợ gia đình trong thời gian sớm nhất.';

    if (duplicate) {
      return res.status(200).json({
        message: successMessage,
        leadId: duplicate._id,
        duplicatePrevented: true,
      });
    }

    // 1. Save Lead immediately to MongoDB first so data is never lost
    const leadDoc = await Lead.create({
      parentName: cleanParent,
      phone: cleanPhone,
      studentName: cleanStudent,
      studentAgeOrBirthYear: cleanAge,
      programInterest,
      need,
      consentAccepted: true,
      tracking: {
        utmSource: String(tracking?.utmSource || '').slice(0, 120),
        utmMedium: String(tracking?.utmMedium || '').slice(0, 120),
        utmCampaign: String(tracking?.utmCampaign || '').slice(0, 160),
        utmContent: String(tracking?.utmContent || '').slice(0, 160),
        fbclid: String(tracking?.fbclid || '').slice(0, 160),
        referrer: String(tracking?.referrer || '').slice(0, 240),
        landingPage: String(tracking?.landingPage || '').slice(0, 240),
      },
      ipHash: hashClientIp(req),
      submittedAt: new Date(),
    });

    // 2. Dispatch email notification and optional Google Sheets sync without failing response if SMTP errors
    const [emailResult, sheetResult] = await Promise.all([
      sendLeadNotificationEmail(leadDoc),
      syncLeadToGoogleSheets(leadDoc),
    ]);

    return res.status(201).json({
      message: successMessage,
      leadId: leadDoc._id,
      emailStatus: emailResult.status,
      sheetSyncStatus: sheetResult.status,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
