import { useEffect, useState } from 'react';
import { Save, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiRequest } from '../../utils/api.js';
import { ImageField } from './ImageField.jsx';

export function ConfigPanel({ token }) {
  const [config, setConfig] = useState(null);
  const [saving, setSaving] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [notice, setNotice] = useState({ type: '', text: '' });

  useEffect(() => {
    apiRequest('/api/admin/config', { token })
      .then((data) => setConfig(data.config))
      .catch((err) => setNotice({ type: 'error', text: err.message }));
  }, [token]);

  const setNested = (section, field) => (value) => {
    const actualValue = value?.target
      ? value.target.type === 'checkbox'
        ? value.target.checked
        : value.target.value
      : value;

    setConfig((prev) => ({
      ...prev,
      [section]: {
        ...(prev?.[section] || {}),
        [field]: actualValue,
      },
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice({ type: '', text: '' });
    try {
      const data = await apiRequest('/api/admin/config', {
        method: 'PUT',
        token,
        body: config,
      });
      setConfig(data.config);
      setNotice({ type: 'ok', text: 'Đã lưu toàn bộ cấu hình nội dung, liên hệ và tracking!' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleTestEmail = async () => {
    setTestingEmail(true);
    setNotice({ type: '', text: '' });
    try {
      // Save first so latest SMTP settings are active
      await apiRequest('/api/admin/config', {
        method: 'PUT',
        token,
        body: config,
      });
      const res = await apiRequest('/api/admin/test-email', {
        method: 'POST',
        token,
        body: { recipientEmail: config?.notifications?.leadRecipientEmail },
      });
      setNotice({ type: 'ok', text: res.message });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    } finally {
      setTestingEmail(false);
    }
  };

  if (!config) {
    return <div className="p-8 text-sm text-neutral-500">Đang tải cấu hình website...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {notice.text && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
            notice.type === 'ok'
              ? 'border-green-200 bg-green-50 text-green-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {notice.type === 'ok' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      {/* Hero Banner */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <h3 className="text-lg font-extrabold text-mindx-dark">1. Banner chính & Slogan</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-neutral-700">Slogan chính</label>
            <input
              type="text"
              value={config.brand?.slogan || ''}
              onChange={setNested('brand', 'slogan')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">Tiêu đề Hero Banner</label>
            <input
              type="text"
              value={config.hero?.title || ''}
              onChange={setNested('hero', 'title')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-700">Mô tả dưới Hero</label>
          <input
            type="text"
            value={config.hero?.subtitle || ''}
            onChange={setNested('hero', 'subtitle')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-700">Thông điệp truyền thông</label>
          <textarea
            rows={2}
            value={config.brand?.communicationMessage || ''}
            onChange={setNested('brand', 'communicationMessage')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ImageField
            label="Ảnh Banner Desktop (16:9)"
            value={config.hero?.desktopImage || ''}
            onChange={setNested('hero', 'desktopImage')}
            token={token}
          />
          <ImageField
            label="Ảnh Banner Mobile (4:5)"
            value={config.hero?.mobileImage || ''}
            onChange={setNested('hero', 'mobileImage')}
            token={token}
          />
        </div>
      </section>

      {/* Section 1 Intro */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <h3 className="text-lg font-extrabold text-mindx-dark">2. Phần Giới thiệu (Section 1)</h3>
        <div>
          <label className="text-xs font-bold text-neutral-700">Tiêu đề giới thiệu</label>
          <input
            type="text"
            value={config.intro?.title || ''}
            onChange={setNested('intro', 'title')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-700">Nội dung giới thiệu</label>
          <textarea
            rows={3}
            value={config.intro?.description || ''}
            onChange={setNested('intro', 'description')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
      </section>

      {/* Contact & Quick Buttons */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <h3 className="text-lg font-extrabold text-mindx-dark">
          3. Thông tin liên hệ, Zalo, Messenger & Google Maps
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-neutral-700">Hotline hiển thị</label>
            <input
              type="text"
              value={config.contact?.hotline || ''}
              onChange={setNested('contact', 'hotline')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">Email hiển thị ở Footer</label>
            <input
              type="text"
              value={config.contact?.email || ''}
              onChange={setNested('contact', 'email')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">Link Fanpage Facebook</label>
            <input
              type="text"
              value={config.contact?.fanpageUrl || ''}
              onChange={setNested('contact', 'fanpageUrl')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">Link Zalo (https://zalo.me/...)</label>
            <input
              type="text"
              value={config.contact?.zaloUrl || ''}
              onChange={setNested('contact', 'zaloUrl')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">Link Messenger (https://m.me/...)</label>
            <input
              type="text"
              value={config.contact?.messengerUrl || ''}
              onChange={setNested('contact', 'messengerUrl')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">Giờ làm việc</label>
            <input
              type="text"
              value={config.contact?.workingHours || ''}
              onChange={setNested('contact', 'workingHours')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-700">Địa chỉ trung tâm</label>
          <input
            type="text"
            value={config.contact?.address || ''}
            onChange={setNested('contact', 'address')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
      </section>

      {/* Email Lead & Google Sheets */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-extrabold text-mindx-dark">
            4. Email nhận thông tin Lead & Đồng bộ Google Sheets
          </h3>
          <button
            type="button"
            onClick={handleTestEmail}
            disabled={testingEmail}
            className="inline-flex items-center gap-1.5 rounded-xl bg-mindx-orange px-4 py-2 text-xs font-bold text-white hover:brightness-95"
          >
            <Send className="h-3.5 w-3.5" />
            {testingEmail ? 'Đang gửi thử...' : 'Lưu & Gửi email kiểm tra'}
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-neutral-700">
              Email nhận thông báo Lead (MindX Cần Thơ)
            </label>
            <input
              type="text"
              value={config.notifications?.leadRecipientEmail || ''}
              onChange={setNested('notifications', 'leadRecipientEmail')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">
              Google Apps Script Webhook URL (Đồng bộ Google Sheets tự động)
            </label>
            <input
              type="text"
              value={config.notifications?.googleSheetsWebhookUrl || ''}
              onChange={setNested('notifications', 'googleSheetsWebhookUrl')}
              placeholder="https://script.google.com/macros/s/.../exec"
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">SMTP Host (VD: smtp.gmail.com)</label>
            <input
              type="text"
              value={config.notifications?.smtpHost || ''}
              onChange={setNested('notifications', 'smtpHost')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">SMTP Port (587 hoặc 465)</label>
            <input
              type="number"
              value={config.notifications?.smtpPort || 587}
              onChange={(e) => setNested('notifications', 'smtpPort')(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">SMTP Username (Email gửi)</label>
            <input
              type="text"
              value={config.notifications?.smtpUser || ''}
              onChange={setNested('notifications', 'smtpUser')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">SMTP App Password</label>
            <input
              type="password"
              value={config.notifications?.smtpPass || ''}
              onChange={setNested('notifications', 'smtpPass')}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      {/* SEO & Tracking */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <h3 className="text-lg font-extrabold text-mindx-dark">
          5. Meta Pixel, Google Analytics 4 & SEO Google
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-neutral-700">Meta Pixel ID (Facebook Ads)</label>
            <input
              type="text"
              value={config.tracking?.metaPixelId || ''}
              onChange={setNested('tracking', 'metaPixelId')}
              placeholder="Ví dụ: 123456789012345"
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-700">Google Analytics 4 (Measurement ID)</label>
            <input
              type="text"
              value={config.tracking?.ga4MeasurementId || ''}
              onChange={setNested('tracking', 'ga4MeasurementId')}
              placeholder="Ví dụ: G-XXXXXXXXXX"
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-700">SEO Meta Title</label>
          <input
            type="text"
            value={config.seo?.metaTitle || ''}
            onChange={setNested('seo', 'metaTitle')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-700">SEO Meta Description</label>
          <textarea
            rows={2}
            value={config.seo?.metaDescription || ''}
            onChange={setNested('seo', 'metaDescription')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
      </section>

      {/* Legal */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <h3 className="text-lg font-extrabold text-mindx-dark">
          6. Chính sách bảo mật & Điều khoản sử dụng
        </h3>
        <div>
          <label className="text-xs font-bold text-neutral-700">Chính sách bảo mật thông tin</label>
          <textarea
            rows={5}
            value={config.legal?.privacyPolicy || ''}
            onChange={setNested('legal', 'privacyPolicy')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-700">Điều khoản sử dụng</label>
          <textarea
            rows={4}
            value={config.legal?.termsOfUse || ''}
            onChange={setNested('legal', 'termsOfUse')}
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
      </section>

      <div className="sticky bottom-4 flex justify-end">
        <button type="submit" disabled={saving} className="btn-primary shadow-lg">
          <Save className="h-4 w-4" />
          <span>{saving ? 'Đang lưu...' : 'Lưu tất cả cấu hình'}</span>
        </button>
      </div>
    </form>
  );
}
