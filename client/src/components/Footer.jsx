import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Clock, ExternalLink, Lock } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

export function Footer({ contact }) {
  const hotline = contact?.hotline || '[Cập nhật số điện thoại]';
  const email = contact?.email || '[Cập nhật email]';
  const hasRealPhone = hotline && !hotline.includes('[Cập nhật');
  const hasRealEmail = email && !email.includes('[Cập nhật');

  return (
    <footer id="lien-he" className="bg-mindx-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Center Info */}
          <div className="lg:col-span-5">
            <BrandLogo lightText />
            <h3 className="mt-5 text-lg font-extrabold text-white">
              {contact?.centerName || 'MindX – Trường Công Nghệ Cần Thơ'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
              Học công nghệ – Kiến tạo tương lai. Môi trường thực hành Robotics, Lập trình và Mỹ thuật số dành cho thế hệ trẻ tại Đồng bằng sông Cửu Long.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-neutral-200">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-mindx-red" />
                <span>
                  {contact?.address ||
                    '153Q Trần Hưng Đạo, TP. Cần Thơ (đối diện Bệnh viện Tim mạch TP. Cần Thơ).'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-mindx-orange" />
                <span>
                  Hotline:{' '}
                  {hasRealPhone ? (
                    <a
                      href={`tel:${hotline.replace(/\s+/g, '')}`}
                      className="font-bold text-white hover:text-mindx-orange"
                    >
                      {hotline}
                    </a>
                  ) : (
                    <span className="font-semibold text-neutral-300">{hotline}</span>
                  )}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-mindx-orange" />
                <span>
                  Email:{' '}
                  {hasRealEmail ? (
                    <a href={`mailto:${email}`} className="font-bold text-white hover:text-mindx-orange">
                      {email}
                    </a>
                  ) : (
                    <span className="font-semibold text-neutral-300">{email}</span>
                  )}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Facebook className="h-5 w-5 shrink-0 text-mindx-red" />
                <span>
                  Fanpage:{' '}
                  <a
                    href={contact?.fanpageUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-white hover:text-mindx-orange"
                  >
                    <span>{contact?.fanpageName || 'MindX Cần Thơ'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-neutral-400" />
                <span className="text-neutral-300">
                  {contact?.workingHours || 'Thứ 2 – Chủ nhật: 08:30 – 21:00'}
                </span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-mindx-orange">
              Liên kết nhanh
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <a href="#gioi-thieu" className="transition hover:text-white">
                  Giới thiệu MindX
                </a>
              </li>
              <li>
                <a href="#chuong-trinh" className="transition hover:text-white">
                  Chương trình đào tạo
                </a>
              </li>
              <li>
                <a href="#san-pham" className="transition hover:text-white">
                  Sản phẩm học viên
                </a>
              </li>
              <li>
                <a href="#dang-ky" className="transition hover:text-white">
                  Đăng ký học thử miễn phí
                </a>
              </li>
              <li>
                <Link to="/chinh-sach-bao-mat" className="transition hover:text-white">
                  Chính sách bảo mật thông tin
                </Link>
              </li>
              <li>
                <Link to="/dieu-khoan-su-dung" className="transition hover:text-white">
                  Điều khoản sử dụng
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-400 transition hover:text-white"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Quản trị nội dung & Lead (CMS)
                </Link>
              </li>
            </ul>
          </div>

          {/* Google Maps */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-mindx-orange">
                Bản đồ vị trí trung tâm
              </h4>
              <a
                href={contact?.googleMapsLink || '#'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-300 hover:text-white"
              >
                Mở Google Maps <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="mt-3 overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-900">
              <iframe
                title="Bản đồ MindX Cần Thơ - 153Q Trần Hưng Đạo"
                src={
                  contact?.googleMapsEmbedUrl ||
                  'https://www.google.com/maps?q=153Q+Tr%E1%BA%A7n+H%C6%B0ng+%C4%90%E1%BA%A1o,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1&output=embed'
                }
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-800 pt-6 text-center text-xs text-neutral-400 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} MindX – Trường Công Nghệ Cần Thơ. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Địa chỉ: 153Q Trần Hưng Đạo, TP. Cần Thơ</p>
        </div>
      </div>
    </footer>
  );
}
