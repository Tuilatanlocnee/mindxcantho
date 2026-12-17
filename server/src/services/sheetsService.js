import { SiteConfig } from '../models/SiteConfig.js';
import { Lead } from '../models/Lead.js';

/**
 * Optional webhook sync to Google Sheets (via Google Apps Script Web App).
 */
export async function syncLeadToGoogleSheets(leadDoc) {
  try {
    const config = await SiteConfig.findOne({ key: 'main' }).lean();
    const webhookUrl =
      (config?.notifications?.googleSheetsWebhookUrl || process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();

    if (!webhookUrl) {
      await Lead.findByIdAndUpdate(leadDoc._id, {
        sheetSyncStatus: 'skipped',
        sheetSyncError: '',
      });
      return { status: 'skipped' };
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        id: String(leadDoc._id),
        submittedAt: new Date(leadDoc.submittedAt || leadDoc.createdAt).toLocaleString('vi-VN', {
          timeZone: 'Asia/Ho_Chi_Minh',
        }),
        parentName: leadDoc.parentName,
        phone: leadDoc.phone,
        studentName: leadDoc.studentName,
        studentAgeOrBirthYear: leadDoc.studentAgeOrBirthYear,
        programInterest: leadDoc.programInterest,
        need: leadDoc.need,
        status: leadDoc.status,
        utmSource: leadDoc.tracking?.utmSource || '',
        utmCampaign: leadDoc.tracking?.utmCampaign || '',
      }),
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Webhook HTTP ${response.status}`);
    }

    await Lead.findByIdAndUpdate(leadDoc._id, {
      sheetSyncStatus: 'synced',
      sheetSyncError: '',
      sheetSyncedAt: new Date(),
    });

    return { status: 'synced' };
  } catch (error) {
    const errMsg = error?.message || 'Không thể đồng bộ Google Sheets';
    await Lead.findByIdAndUpdate(leadDoc._id, {
      sheetSyncStatus: 'failed',
      sheetSyncError: errMsg,
    });
    return { status: 'failed', message: errMsg };
  }
}
