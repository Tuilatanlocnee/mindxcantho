import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, FileText } from 'lucide-react';
import { apiRequest } from '../utils/api.js';
import { BrandLogo } from '../components/BrandLogo.jsx';

export function LegalPage({ type }) {
  const [legal, setLegal] = useState(null);
  const [loading, setLoading] = useState(true);

  const isPrivacy = type === 'privacy';
  const title = isPrivacy
    ? 'Chính sách bảo vệ và xử lý dữ liệu cá nhân'
    : 'Điều khoản sử dụng website';

  useEffect(() => {
    document.title = `${title} | MindX Cần Thơ`;
    apiRequest('/api/public/site-data')
      .then((data) => setLegal(data?.config?.legal || {}))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [title]);

  const content = isPrivacy ? legal?.privacyPolicy : legal?.termsOfUse;

  return (
    <div className="min-h-screen bg-mindx-gray">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/">
            <BrandLogo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 px-4 py-2 text-sm font-bold text-mindx-dark transition hover:border-mindx-red hover:text-mindx-red"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-soft sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1 text-xs font-extrabold text-mindx-red">
            {isPrivacy ? <ShieldCheck className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
            <span>MindX – Trường Công Nghệ Cần Thơ</span>
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-mindx-dark sm:text-3xl">{title}</h1>

          {loading ? (
            <p className="mt-6 text-sm text-neutral-500">Đang tải nội dung...</p>
          ) : (
            <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-neutral-700 sm:text-base">
              {content || 'Nội dung đang được cập nhật.'}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
