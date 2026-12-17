import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Send, RefreshCw, AlertCircle } from 'lucide-react';
import { apiRequest } from '../utils/api.js';
import { captureUtmParams, trackLeadConversion } from '../utils/tracking.js';

const DEFAULT_PROGRAMS = [
  'Robotics',
  'Scratch',
  'Game Creator',
  'App Producer',
  'Website Developer',
  'Computer Scientist',
  'Digital Art',
  'Chưa xác định, cần tư vấn',
];

const DEFAULT_NEEDS = [
  'Đăng ký học thử miễn phí',
  'Tư vấn lộ trình học',
  'Tìm hiểu học phí',
  'Tìm hiểu chương trình đào tạo',
];

export function LeadFormSection({
  leadFormConfig,
  formOptions,
  selectedProgram,
  selectedNeed,
  onClearPreselect,
}) {
  const programOptions = formOptions?.programInterest || DEFAULT_PROGRAMS;
  const needOptions = formOptions?.need || DEFAULT_NEEDS;

  const [form, setForm] = useState({
    parentName: '',
    phone: '',
    studentName: '',
    studentAgeOrBirthYear: '',
    programInterest: selectedProgram || programOptions[0],
    need: selectedNeed || needOptions[0],
    consentAccepted: true,
    website: '', // Honeypot field
    challengeAnswer: '',
  });

  const [challenge, setChallenge] = useState({ question: '', token: '' });
  const [loadingChallenge, setLoadingChallenge] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadSpamChallenge = async () => {
    setLoadingChallenge(true);
    try {
      const data = await apiRequest('/api/public/spam-challenge');
      setChallenge({ question: data.question, token: data.token });
      setForm((prev) => ({ ...prev, challengeAnswer: '' }));
    } catch {
      // Fallback gracefully if API temporarily unreachable
    } finally {
      setLoadingChallenge(false);
    }
  };

  useEffect(() => {
    loadSpamChallenge();
  }, []);

  useEffect(() => {
    if (selectedProgram && programOptions.includes(selectedProgram)) {
      setForm((prev) => ({ ...prev, programInterest: selectedProgram }));
      setSuccessMsg('');
    }
  }, [selectedProgram, programOptions]);

  useEffect(() => {
    if (selectedNeed && needOptions.includes(selectedNeed)) {
      setForm((prev) => ({ ...prev, need: selectedNeed }));
    }
  }, [selectedNeed, needOptions]);

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const tracking = captureUtmParams();
      const response = await apiRequest('/api/public/leads', {
        method: 'POST',
        body: {
          parentName: form.parentName,
          phone: form.phone,
          studentName: form.studentName,
          studentAgeOrBirthYear: form.studentAgeOrBirthYear,
          programInterest: form.programInterest,
          need: form.need,
          consentAccepted: form.consentAccepted,
          website: form.website,
          challengeToken: challenge.token,
          challengeAnswer: form.challengeAnswer,
          tracking,
        },
      });

      trackLeadConversion(form.programInterest, form.need);
      setSuccessMsg(
        response.message ||
          leadFormConfig?.successMessage ||
          'Cảm ơn Ba/Mẹ đã quan tâm đến MindX Cần Thơ! Thông tin đã được ghi nhận. Đội ngũ tư vấn sẽ liên hệ hỗ trợ gia đình trong thời gian sớm nhất.'
      );

      setForm((prev) => ({
        ...prev,
        parentName: '',
        phone: '',
        studentName: '',
        studentAgeOrBirthYear: '',
        challengeAnswer: '',
        website: '',
      }));
      onClearPreselect?.();
      loadSpamChallenge();
    } catch (err) {
      setErrorMsg(err.message || 'Không thể gửi đăng ký. Ba/Mẹ vui lòng kiểm tra lại thông tin.');
      if (err.data?.refreshChallenge) {
        loadSpamChallenge();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="dang-ky" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-mindx-gray shadow-soft lg:grid lg:grid-cols-12">
          {/* Left Callout */}
          <div className="flex flex-col justify-between bg-mindx-dark p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-mindx-red px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                Đăng ký tư vấn & Học thử
              </span>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
                {leadFormConfig?.title || 'ĐĂNG KÝ TRẢI NGHIỆM CÔNG NGHỆ MIỄN PHÍ'}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                {leadFormConfig?.description ||
                  'Để lại thông tin, đội ngũ tư vấn MindX Cần Thơ sẽ liên hệ hỗ trợ gia đình lựa chọn chương trình phù hợp với độ tuổi và sở thích của con.'}
              </p>

              <ul className="mt-8 space-y-3.5 text-sm text-neutral-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mindx-orange" />
                  <span>Trải nghiệm thực hành Robotics, Coding hoặc Digital Art trực tiếp tại 153Q Trần Hưng Đạo.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mindx-orange" />
                  <span>Đánh giá năng lực tư duy logic & sáng tạo phù hợp với độ tuổi của con.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mindx-orange" />
                  <span>Nhận lộ trình học tập cá nhân hóa và thông tin học phí minh bạch.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-neutral-700 bg-neutral-900/70 p-4 text-xs text-neutral-300">
              <div className="flex items-center gap-2 font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-mindx-orange" />
                <span>Bảo mật thông tin tuyệt đối</span>
              </div>
              <p className="mt-1 leading-relaxed">
                Thông tin phụ huynh và học viên được lưu trữ bảo mật và chỉ sử dụng để tư vấn chương trình học tại MindX Cần Thơ.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white p-6 sm:p-10 lg:col-span-7">
            {successMsg ? (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-green-200 bg-green-50/80 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-mindx-dark">
                  Đăng ký thành công!
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {successMsg}
                </p>
                <button
                  type="button"
                  onClick={() => setSuccessMsg('')}
                  className="mt-6 rounded-xl border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-mindx-dark transition hover:border-mindx-red hover:text-mindx-red"
                >
                  Đăng ký thêm cho bé khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot anti-spam (hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_url">Website</label>
                  <input
                    id="website_url"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange('website')}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-xs font-bold uppercase tracking-wide text-mindx-dark"
                    >
                      1. Họ và tên phụ huynh <span className="text-mindx-red">*</span>
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      required
                      placeholder="Ví dụ: Nguyễn Minh Tuấn"
                      value={form.parentName}
                      onChange={handleChange('parentName')}
                      className="mt-1.5 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-mindx-red focus:ring-2 focus:ring-red-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wide text-mindx-dark"
                    >
                      2. Số điện thoại <span className="text-mindx-red">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="Ví dụ: 0912 345 678"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      className="mt-1.5 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-mindx-red focus:ring-2 focus:ring-red-100"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-xs font-bold uppercase tracking-wide text-mindx-dark"
                    >
                      3. Họ và tên học viên <span className="text-mindx-red">*</span>
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      required
                      placeholder="Ví dụ: Nguyễn Gia Hân"
                      value={form.studentName}
                      onChange={handleChange('studentName')}
                      className="mt-1.5 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-mindx-red focus:ring-2 focus:ring-red-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studentAgeOrBirthYear"
                      className="block text-xs font-bold uppercase tracking-wide text-mindx-dark"
                    >
                      4. Năm sinh hoặc độ tuổi của học viên <span className="text-mindx-red">*</span>
                    </label>
                    <input
                      id="studentAgeOrBirthYear"
                      type="text"
                      required
                      placeholder="Ví dụ: 2015 hoặc 10 tuổi"
                      value={form.studentAgeOrBirthYear}
                      onChange={handleChange('studentAgeOrBirthYear')}
                      className="mt-1.5 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-mindx-red focus:ring-2 focus:ring-red-100"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="programInterest"
                      className="block text-xs font-bold uppercase tracking-wide text-mindx-dark"
                    >
                      5. Chương trình quan tâm <span className="text-mindx-red">*</span>
                    </label>
                    <select
                      id="programInterest"
                      value={form.programInterest}
                      onChange={handleChange('programInterest')}
                      className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-mindx-red focus:ring-2 focus:ring-red-100"
                    >
                      {programOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="need"
                      className="block text-xs font-bold uppercase tracking-wide text-mindx-dark"
                    >
                      6. Nhu cầu <span className="text-mindx-red">*</span>
                    </label>
                    <select
                      id="need"
                      value={form.need}
                      onChange={handleChange('need')}
                      className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-mindx-red focus:ring-2 focus:ring-red-100"
                    >
                      {needOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Anti-spam math challenge */}
                <div className="rounded-2xl border border-neutral-200 bg-mindx-gray p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="challengeAnswer"
                      className="text-xs font-bold text-mindx-dark sm:text-sm"
                    >
                      Xác thực chống spam: Nhập kết quả phép tính{' '}
                      <span className="rounded-lg bg-white px-2.5 py-1 font-extrabold text-mindx-red">
                        {challenge.question || '...'}
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={loadSpamChallenge}
                      disabled={loadingChallenge}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-mindx-red"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${loadingChallenge ? 'animate-spin' : ''}`} />
                      Đổi câu hỏi
                    </button>
                  </div>
                  <input
                    id="challengeAnswer"
                    type="text"
                    inputMode="numeric"
                    required
                    placeholder="Nhập đáp án số (ví dụ: 7)"
                    value={form.challengeAnswer}
                    onChange={handleChange('challengeAnswer')}
                    className="mt-2.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-mindx-red focus:ring-2 focus:ring-red-100"
                  />
                </div>

                {/* Personal Data Consent */}
                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-neutral-600">
                  <input
                    type="checkbox"
                    checked={form.consentAccepted}
                    onChange={handleChange('consentAccepted')}
                    className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-mindx-red focus:ring-mindx-red"
                  />
                  <span>
                    Tôi đồng ý cho MindX Cần Thơ thu thập và xử lý thông tin liên hệ trên để phục vụ tư vấn giáo dục theo{' '}
                    <Link
                      to="/chinh-sach-bao-mat"
                      className="font-bold text-mindx-red underline hover:text-mindx-red-dark"
                    >
                      Chính sách bảo vệ và xử lý dữ liệu cá nhân
                    </Link>
                    .
                  </span>
                </label>

                {errorMsg && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-4 text-base"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting
                      ? 'ĐANG GỬI THÔNG TIN...'
                      : leadFormConfig?.submitButtonText || 'ĐĂNG KÝ NGAY'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
