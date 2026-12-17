import mongoose from 'mongoose';

export const PROGRAM_INTEREST_OPTIONS = [
  'Robotics',
  'Scratch',
  'Game Creator',
  'App Producer',
  'Website Developer',
  'Computer Scientist',
  'Digital Art',
  'Chưa xác định, cần tư vấn',
];

export const NEED_OPTIONS = [
  'Đăng ký học thử miễn phí',
  'Tư vấn lộ trình học',
  'Tìm hiểu học phí',
  'Tìm hiểu chương trình đào tạo',
];

const leadSchema = new mongoose.Schema(
  {
    parentName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    studentName: { type: String, required: true, trim: true },
    studentAgeOrBirthYear: { type: String, required: true, trim: true },
    programInterest: {
      type: String,
      required: true,
      enum: PROGRAM_INTEREST_OPTIONS,
    },
    need: {
      type: String,
      required: true,
      enum: NEED_OPTIONS,
    },
    consentAccepted: { type: Boolean, required: true, default: false },
    status: {
      type: String,
      enum: ['new', 'contacted', 'trial_scheduled', 'enrolled', 'closed'],
      default: 'new',
    },
    notes: { type: String, default: '' },
    emailStatus: {
      type: String,
      enum: ['pending', 'sent', 'failed', 'unconfigured'],
      default: 'pending',
    },
    emailSentTo: { type: String, default: '' },
    emailSentAt: { type: Date },
    emailError: { type: String, default: '' },
    emailRetryCount: { type: Number, default: 0 },
    lastEmailAttemptAt: { type: Date },
    sheetSyncStatus: {
      type: String,
      enum: ['pending', 'synced', 'failed', 'skipped'],
      default: 'pending',
    },
    sheetSyncError: { type: String, default: '' },
    sheetSyncedAt: { type: Date },
    tracking: {
      utmSource: { type: String, default: '' },
      utmMedium: { type: String, default: '' },
      utmCampaign: { type: String, default: '' },
      utmContent: { type: String, default: '' },
      fbclid: { type: String, default: '' },
      referrer: { type: String, default: '' },
      landingPage: { type: String, default: '' },
    },
    ipHash: { type: String, default: '' },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

leadSchema.index({ submittedAt: -1 });
leadSchema.index({ phone: 1, submittedAt: -1 });
leadSchema.index({ status: 1, emailStatus: 1 });

export const Lead = mongoose.model('Lead', leadSchema);
