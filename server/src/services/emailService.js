import nodemailer from 'nodemailer';
import { SiteConfig } from '../models/SiteConfig.js';
import { Lead } from '../models/Lead.js';

function isPlaceholderEmail(value) {
  if (!value || typeof value !== 'string') return true;
  const trimmed = value.trim();
  return !trimmed || trimmed.includes('[Chờ') || !trimmed.includes('@');
}

function formatVietnamTime(dateInput) {
  return new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(dateInput));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function resolveMailSettings() {
  const config = await SiteConfig.findOne({ key: 'main' }).lean();
  const notif = config?.notifications || {};

  const recipientEmail =
    (!isPlaceholderEmail(notif.leadRecipientEmail) ? notif.leadRecipientEmail : '') ||
    (!isPlaceholderEmail(process.env.LEAD_EMAIL_TO) ? process.env.LEAD_EMAIL_TO : '');

  const host = (notif.smtpHost || process.env.SMTP_HOST || '').trim();
  const port = Number(notif.smtpPort || process.env.SMTP_PORT || 587);
  const secure =
    typeof notif.smtpSecure === 'boolean'
      ? notif.smtpSecure
      : String(process.env.SMTP_SECURE || 'false') === 'true';
  const user = (notif.smtpUser || process.env.SMTP_USER || '').trim();
  const pass = (notif.smtpPass || process.env.SMTP_PASS || '').trim();
  const from = (notif.smtpFrom || process.env.SMTP_FROM || user || 'MindX Cần Thơ <no-reply@mindx.edu.vn>').trim();

  return { recipientEmail, host, port, secure, user, pass, from };
}

function buildLeadEmailContent(lead) {
  const submittedStr = formatVietnamTime(lead.submittedAt || lead.createdAt || Date.now());
  const subject = `[MindX Cần Thơ] Lead mới: ${lead.parentName} - Quan tâm ${lead.programInterest}`;

  const text = [
    'THÔNG TIN KHÁCH HÀNG ĐĂNG KÝ TỪ WEBSITE MINDX CẦN THƠ',
    '====================================================',
    `Thời gian gửi form: ${submittedStr}`,
    `Họ và tên phụ huynh: ${lead.parentName}`,
    `Số điện thoại: ${lead.phone}`,
    `Họ và tên học viên: ${lead.studentName}`,
    `Năm sinh / Độ tuổi: ${lead.studentAgeOrBirthYear}`,
    `Chương trình quan tâm: ${lead.programInterest}`,
    `Nhu cầu: ${lead.need}`,
    `Nguồn chiến dịch (UTM Source): ${lead.tracking?.utmSource || 'Trực tiếp / Không có'}`,
    `Chiến dịch (UTM Campaign): ${lead.tracking?.utmCampaign || 'Không có'}`,
    '====================================================',
    'Dữ liệu đã được lưu an toàn trong MongoDB của MindX Cần Thơ.',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e5e5e5; border-radius: 12px; overflow: hidden;">
      <div style="background: #E53935; color: #FFFFFF; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">MindX Cần Thơ – Lead Đăng Ký Mới</h2>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.92;">Thời gian gửi: ${escapeHtml(submittedStr)}</p>
      </div>
      <div style="padding: 24px; background: #FFFFFF; color: #171717;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; color: #666; width: 38%;">Họ và tên phụ huynh</td><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; font-weight: 700;">${escapeHtml(lead.parentName)}</td></tr>
          <tr><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; color: #666;">Số điện thoại</td><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; font-weight: 700; color: #E53935;">${escapeHtml(lead.phone)}</td></tr>
          <tr><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; color: #666;">Họ và tên học viên</td><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; font-weight: 600;">${escapeHtml(lead.studentName)}</td></tr>
          <tr><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; color: #666;">Năm sinh / Độ tuổi</td><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0;">${escapeHtml(lead.studentAgeOrBirthYear)}</td></tr>
          <tr><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; color: #666;">Chương trình quan tâm</td><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0;"><span style="background: #FFF3E0; color: #E65100; padding: 4px 10px; border-radius: 999px; font-weight: 700;">${escapeHtml(lead.programInterest)}</span></td></tr>
          <tr><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; color: #666;">Nhu cầu</td><td style="padding: 10px 8px; border-bottom: 1px solid #f0f0f0; font-weight: 600;">${escapeHtml(lead.need)}</td></tr>
          <tr><td style="padding: 10px 8px; color: #666;">Nguồn / Chiến dịch</td><td style="padding: 10px 8px;">${escapeHtml(lead.tracking?.utmSource || 'Trực tiếp')} ${lead.tracking?.utmCampaign ? `(${escapeHtml(lead.tracking.utmCampaign)})` : ''}</td></tr>
        </table>
      </div>
      <div style="background: #F5F5F5; padding: 14px 24px; font-size: 12px; color: #666;">
        MindX – Trường Công Nghệ Cần Thơ | 153Q Trần Hưng Đạo, TP. Cần Thơ
      </div>
    </div>
  `;

  return { subject, text, html };
}

/**
 * Dispatches lead email notification without throwing away MongoDB data if email fails.
 */
export async function sendLeadNotificationEmail(leadDoc) {
  const settings = await resolveMailSettings();
  const now = new Date();

  if (!settings.recipientEmail || !settings.host || !settings.user || !settings.pass) {
    const missingReason = !settings.recipientEmail
      ? 'Chưa cấu hình email tiếp nhận lead chính thức của MindX Cần Thơ.'
      : 'Chưa cấu hình máy chủ SMTP gửi email.';

    await Lead.findByIdAndUpdate(leadDoc._id, {
      emailStatus: 'unconfigured',
      emailError: missingReason,
      lastEmailAttemptAt: now,
    });
    return { status: 'unconfigured', message: missingReason };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: settings.host,
      port: settings.port,
      secure: settings.secure,
      auth: {
        user: settings.user,
        pass: settings.pass,
      },
    });

    const { subject, text, html } = buildLeadEmailContent(leadDoc);

    await transporter.sendMail({
      from: settings.from,
      to: settings.recipientEmail,
      subject,
      text,
      html,
    });

    await Lead.findByIdAndUpdate(leadDoc._id, {
      emailStatus: 'sent',
      emailSentTo: settings.recipientEmail,
      emailSentAt: now,
      emailError: '',
      lastEmailAttemptAt: now,
      $inc: { emailRetryCount: 1 },
    });

    return { status: 'sent', sentTo: settings.recipientEmail };
  } catch (error) {
    const errMsg = error?.message || 'Lỗi gửi email không xác định';
    console.error('[EmailService] Failed sending lead email:', errMsg);

    await Lead.findByIdAndUpdate(leadDoc._id, {
      emailStatus: 'failed',
      emailSentTo: settings.recipientEmail,
      emailError: errMsg,
      lastEmailAttemptAt: now,
      $inc: { emailRetryCount: 1 },
    });

    return { status: 'failed', message: errMsg };
  }
}

export async function sendTestEmail(overrideRecipient) {
  const settings = await resolveMailSettings();
  const target = !isPlaceholderEmail(overrideRecipient) ? overrideRecipient : settings.recipientEmail;

  if (!target || !settings.host || !settings.user || !settings.pass) {
    throw new Error('Vui lòng điền đầy đủ Email nhận lead, SMTP Host, SMTP User và SMTP Password trước khi kiểm tra.');
  }

  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    auth: { user: settings.user, pass: settings.pass },
  });

  await transporter.sendMail({
    from: settings.from,
    to: target,
    subject: '[MindX Cần Thơ] Kiểm tra kết nối email nhận Lead thành công',
    text: `Hệ thống website MindX Cần Thơ đã kết nối email thành công lúc ${formatVietnamTime(new Date())}.`,
  });

  return { sentTo: target };
}

/**
 * Periodically retries failed email notifications up to 5 times so no lead notification is silently lost.
 */
export function startEmailRetryWorker() {
  const INTERVAL_MS = 5 * 60 * 1000;
  const timer = setInterval(async () => {
    try {
      const settings = await resolveMailSettings();
      if (!settings.recipientEmail || !settings.host || !settings.user || !settings.pass) {
        return;
      }

      const pendingLeads = await Lead.find({
        emailStatus: 'failed',
        emailRetryCount: { $lt: 5 },
      })
        .sort({ submittedAt: 1 })
        .limit(10);

      for (const lead of pendingLeads) {
        await sendLeadNotificationEmail(lead);
      }
    } catch (error) {
      console.error('[EmailRetryWorker] Error:', error.message);
    }
  }, INTERVAL_MS);

  timer.unref();
}
