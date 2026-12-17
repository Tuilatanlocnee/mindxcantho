import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

export function Header({ onNavigateProgram, onClickRegister }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAnchor = (e, targetId, programTab = null) => {
    e.preventDefault();
    setMobileOpen(false);
    if (programTab && onNavigateProgram) {
      onNavigateProgram(programTab);
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'Trang chủ', href: '#trang-chu', id: 'trang-chu', programTab: null },
    { label: 'Robotics', href: '#chuong-trinh', id: 'chuong-trinh', programTab: 'robotics' },
    { label: 'Coding', href: '#chuong-trinh', id: 'chuong-trinh', programTab: 'coding' },
    { label: 'Digital Art', href: '#chuong-trinh', id: 'chuong-trinh', programTab: 'digital-art' },
    { label: 'Về MindX', href: '#gioi-thieu', id: 'gioi-thieu', programTab: null },
    { label: 'Liên hệ', href: '#lien-he', id: 'lien-he', programTab: null },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#trang-chu"
          onClick={(e) => handleAnchor(e, 'trang-chu')}
          aria-label="MindX Cần Thơ Trang chủ"
        >
          <BrandLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.id, item.programTab)}
              className="text-sm font-semibold text-mindx-dark transition-colors hover:text-mindx-red"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onClickRegister?.();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-mindx-red px-3.5 py-2.5 text-xs font-bold tracking-wide text-white shadow-sm transition hover:bg-mindx-red-dark sm:px-5 sm:text-sm"
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>ĐĂNG KÝ HỌC THỬ</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-mindx-dark transition hover:bg-mindx-gray lg:hidden"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Điều hướng di động">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.id, item.programTab)}
                className="rounded-xl px-3.5 py-3 text-base font-semibold text-mindx-dark transition hover:bg-mindx-gray hover:text-mindx-red"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
