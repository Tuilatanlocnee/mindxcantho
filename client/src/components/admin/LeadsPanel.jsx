import { useEffect, useState } from 'react';
import {
  Download,
  RefreshCw,
  Mail,
  Trash2,
  Search,
  Sheet,
  Save,
  AlertTriangle,
} from 'lucide-react';
import { apiRequest } from '../../utils/api.js';

const LEAD_STATUS_OPTIONS = [
  { value: 'new', label: 'Mới tiếp nhận', badge: 'bg-red-50 text-mindx-red' },
  { value: 'contacted', label: 'Đã liên hệ', badge: 'bg-blue-50 text-blue-700' },
  { value: 'trial_scheduled', label: 'Đã hẹn học thử', badge: 'bg-orange-50 text-orange-700' },
  { value: 'enrolled', label: 'Đã nhập học', badge: 'bg-green-50 text-green-700' },
  { value: 'closed', label: 'Đóng / Không nhu cầu', badge: 'bg-neutral-100 text-neutral-600' },
];

const EMAIL_BADGES = {
  sent: { label: 'Đã gửi email', cls: 'bg-green-50 text-green-700' },
  failed: { label: 'Lỗi gửi email', cls: 'bg-red-50 text-red-700' },
  unconfigured: { label: 'Chưa cấu hình email', cls: 'bg-amber-50 text-amber-800' },
  pending: { label: 'Đang chờ gửi', cls: 'bg-neutral-100 text-neutral-700' },
};

export function LeadsPanel({ token }) {
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [emailFilter, setEmailFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [noteDrafts, setNoteDrafts] = useState({});
  const [feedback, setFeedback] = useState('');

  const fetchAll = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (statusFilter) qs.set('status', statusFilter);
      if (emailFilter) qs.set('emailStatus', emailFilter);

      const [dashRes, leadsRes] = await Promise.all([
        apiRequest('/api/admin/dashboard', { token }),
        apiRequest(`/api/admin/leads?${qs.toString()}`, { token }),
      ]);
      setStats(dashRes.stats);
      setLeads(leadsRes.items || []);
      setTotal(leadsRes.total || 0);
      const nextNotes = {};
      (leadsRes.items || []).forEach((item) => {
        nextNotes[item._id] = item.notes || '';
      });
      setNoteDrafts(nextNotes);
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [statusFilter, emailFilter]);

  const handleUpdateLead = async (id, patch) => {
    try {
      await apiRequest(`/api/admin/leads/${id}`, {
        method: 'PATCH',
        token,
        body: patch,
      });
      setFeedback('Đã cập nhật thông tin lead.');
      fetchAll();
    } catch (err) {
      setFeedback(err.message);
    }
  };

  const handleResendEmail = async (id) => {
    try {
      const res = await apiRequest(`/api/admin/leads/${id}/resend-email`, {
        method: 'POST',
        token,
      });
      setFeedback(
        res.result?.status === 'sent'
          ? `Đã gửi lại email thành công tới ${res.result.sentTo}.`
          : `Trạng thái email: ${res.result?.message || res.result?.status}`
      );
      fetchAll();
    } catch (err) {
      setFeedback(err.message);
    }
  };

  const handleSyncSheet = async (id) => {
    try {
      const res = await apiRequest(`/api/admin/leads/${id}/sync-sheet`, {
        method: 'POST',
        token,
      });
      setFeedback(`Đồng bộ Google Sheets: ${res.result?.status}`);
      fetchAll();
    } catch (err) {
      setFeedback(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa lead này khỏi cơ sở dữ liệu?')) return;
    try {
      await apiRequest(`/api/admin/leads/${id}`, { method: 'DELETE', token });
      fetchAll();
    } catch (err) {
      setFeedback(err.message);
    }
  };

  const handleExport = async (format) => {
    try {
      const qs = new URLSearchParams({ format });
      if (statusFilter) qs.set('status', statusFilter);

      const response = await fetch(`/api/admin/leads/export?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Xuất file thất bại.');

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mindx-can-tho-leads.${format}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setFeedback(err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="text-xs font-bold text-neutral-500">TỔNG LEAD</div>
            <div className="mt-1 text-2xl font-extrabold text-mindx-dark">{stats.totalLeads}</div>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="text-xs font-bold text-neutral-500">MỚI TIẾP NHẬN</div>
            <div className="mt-1 text-2xl font-extrabold text-mindx-red">{stats.newLeads}</div>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="text-xs font-bold text-neutral-500">ĐÃ HẸN HỌC THỬ</div>
            <div className="mt-1 text-2xl font-extrabold text-mindx-orange">
              {stats.trialScheduled}
            </div>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="text-xs font-bold text-neutral-500">ĐÃ NHẬP HỌC</div>
            <div className="mt-1 text-2xl font-extrabold text-green-600">{stats.enrolled}</div>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="text-xs font-bold text-amber-800">CHƯA GỬI / LỖI EMAIL</div>
            <div className="mt-1 text-2xl font-extrabold text-amber-900">
              {(stats.failedEmails || 0) + (stats.unconfiguredEmails || 0)}
            </div>
          </div>
        </div>
      )}

      {/* Filter + Export Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchAll()}
              placeholder="Tìm tên, SĐT, chương trình..."
              className="rounded-xl border border-neutral-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-mindx-red"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Tất cả trạng thái tư vấn</option>
            {LEAD_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={emailFilter}
            onChange={(e) => setEmailFilter(e.target.value)}
            className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Tất cả trạng thái email</option>
            <option value="sent">Đã gửi email</option>
            <option value="failed">Gửi email thất bại</option>
            <option value="unconfigured">Chưa cấu hình email</option>
          </select>

          <button
            type="button"
            onClick={fetchAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 px-3 py-2 text-sm font-bold text-mindx-dark hover:bg-mindx-gray"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Lọc / Làm mới
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleExport('xlsx')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700"
          >
            <Download className="h-4 w-4" />
            Xuất Excel (.xlsx)
          </button>
          <button
            type="button"
            onClick={() => handleExport('csv')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-bold text-mindx-dark hover:bg-mindx-gray"
          >
            <Download className="h-4 w-4" />
            Xuất CSV (Google Sheets)
          </button>
        </div>
      </div>

      {feedback && (
        <div className="flex items-center justify-between rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-medium text-orange-900">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} className="text-xs font-bold underline">
            Đóng
          </button>
        </div>
      )}

      {/* Leads List */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="border-b border-neutral-200 px-5 py-3 text-xs font-bold text-neutral-500">
          Hiển thị {leads.length} / {total} khách hàng đã lưu an toàn trong MongoDB
        </div>

        {leads.length === 0 ? (
          <div className="p-10 text-center text-sm text-neutral-500">
            Chưa có dữ liệu khách hàng phù hợp bộ lọc.
          </div>
        ) : (
          <div className="divide-y divide-neutral-200">
            {leads.map((lead) => {
              const emailBadge = EMAIL_BADGES[lead.emailStatus] || EMAIL_BADGES.pending;
              return (
                <div key={lead._id} className="space-y-3 p-5 hover:bg-neutral-50/70">
                  <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-extrabold text-mindx-dark">
                          {lead.parentName}
                        </span>
                        <a
                          href={`tel:${lead.phone}`}
                          className="rounded-full bg-red-50 px-3 py-0.5 text-xs font-extrabold text-mindx-red"
                        >
                          {lead.phone}
                        </a>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${emailBadge.cls}`}>
                          {emailBadge.label}
                        </span>
                        {lead.sheetSyncStatus === 'synced' && (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                            Đã đồng bộ Sheet
                          </span>
                        )}
                      </div>

                      <div className="text-sm text-neutral-700">
                        Học viên: <strong>{lead.studentName}</strong> ({lead.studentAgeOrBirthYear}) • Quan tâm:{' '}
                        <strong className="text-mindx-orange">{lead.programInterest}</strong> • Nhu cầu:{' '}
                        <strong>{lead.need}</strong>
                      </div>

                      <div className="text-xs text-neutral-500">
                        Gửi lúc:{' '}
                        {new Date(lead.submittedAt || lead.createdAt).toLocaleString('vi-VN', {
                          timeZone: 'Asia/Ho_Chi_Minh',
                        })}
                        {lead.tracking?.utmSource ? ` • UTM: ${lead.tracking.utmSource}` : ''}
                        {lead.tracking?.utmCampaign ? ` (${lead.tracking.utmCampaign})` : ''}
                      </div>

                      {lead.emailError && lead.emailStatus !== 'sent' && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-amber-800">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>{lead.emailError}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={lead.status}
                        onChange={(e) => handleUpdateLead(lead._id, { status: e.target.value })}
                        className="rounded-xl border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold"
                      >
                        {LEAD_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => handleResendEmail(lead._id)}
                        title="Gửi lại thông báo email"
                        className="inline-flex items-center gap-1 rounded-xl border border-neutral-300 px-3 py-1.5 text-xs font-bold hover:border-mindx-red hover:text-mindx-red"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Gửi email
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSyncSheet(lead._id)}
                        title="Đồng bộ lên Google Sheets"
                        className="inline-flex items-center gap-1 rounded-xl border border-neutral-300 px-3 py-1.5 text-xs font-bold hover:border-green-600 hover:text-green-700"
                      >
                        <Sheet className="h-3.5 w-3.5" />
                        Sync Sheet
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(lead._id)}
                        className="rounded-xl border border-neutral-200 p-1.5 text-neutral-400 hover:border-red-200 hover:text-red-600"
                        aria-label="Xóa lead"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={noteDrafts[lead._id] ?? ''}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [lead._id]: e.target.value }))
                      }
                      placeholder="Ghi chú tư vấn (lịch hẹn học thử, phản hồi phụ huynh...)"
                      className="min-w-[240px] flex-1 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-mindx-red"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateLead(lead._id, { notes: noteDrafts[lead._id] ?? '' })
                      }
                      className="inline-flex items-center gap-1 rounded-xl bg-mindx-dark px-3 py-1.5 text-xs font-bold text-white hover:bg-neutral-800"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Lưu ghi chú
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
