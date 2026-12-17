import { ArrowRight, BookOpenCheck, Cpu, Code2, Palette } from 'lucide-react';

export function HeroBanner({ hero, brand, onClickTrial, onExplorePrograms }) {
  return (
    <section id="trang-chu" className="relative overflow-hidden bg-white tech-grid-bg">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-mindx-red/20 bg-red-50 px-4 py-1.5 text-xs font-extrabold tracking-wider text-mindx-red sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-mindx-orange" />
              <span>{hero?.badge || brand?.slogan || 'HỌC CÔNG NGHỆ – KIẾN TẠO TƯƠNG LAI'}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-mindx-dark sm:text-4xl lg:text-5xl">
              {hero?.title || 'MỞ KHÓA TIỀM NĂNG CÔNG NGHỆ CỦA CON'}
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-neutral-700 sm:text-lg">
              {hero?.subtitle ||
                'Khám phá Robotics, Lập trình và Mỹ thuật số tại MindX Cần Thơ.'}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {brand?.communicationMessage ||
                'Không chỉ học cách sử dụng công nghệ, trẻ được khám phá, sáng tạo và tự tay xây dựng những sản phẩm công nghệ của riêng mình.'}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={onClickTrial} className="btn-primary">
                <span>{hero?.primaryCtaText || 'ĐĂNG KÝ HỌC THỬ MIỄN PHÍ'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button type="button" onClick={onExplorePrograms} className="btn-secondary">
                <BookOpenCheck className="h-4 w-4" />
                <span>{hero?.secondaryCtaText || 'KHÁM PHÁ CHƯƠNG TRÌNH HỌC'}</span>
              </button>
            </div>

            {/* 3 Tech Discipline Pills */}
            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-card">
                <Cpu className="h-5 w-5 text-mindx-red" />
                <div className="mt-1.5 text-xs font-bold text-mindx-dark sm:text-sm">Robotics</div>
                <div className="text-[11px] text-neutral-500">Lắp ráp & Cảm biến</div>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-card">
                <Code2 className="h-5 w-5 text-mindx-orange" />
                <div className="mt-1.5 text-xs font-bold text-mindx-dark sm:text-sm">Coding</div>
                <div className="text-[11px] text-neutral-500">Game • App • Web</div>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-card">
                <Palette className="h-5 w-5 text-mindx-red" />
                <div className="mt-1.5 text-xs font-bold text-mindx-dark sm:text-sm">Digital Art</div>
                <div className="text-[11px] text-neutral-500">Tư duy Mỹ thuật số</div>
              </div>
            </div>
          </div>

          {/* Responsive Desktop + Mobile Banner Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-mindx-gray p-2 shadow-soft sm:p-3">
              {/* Desktop / Tablet Banner */}
              <img
                src={hero?.desktopImage || '/images/hero-desktop.svg'}
                alt="Học viên MindX Cần Thơ thực hành Robotics, Lập trình và Digital Art"
                className="hidden aspect-video w-full rounded-2xl object-cover sm:block"
              />
              {/* Mobile Dedicated Banner */}
              <img
                src={hero?.mobileImage || '/images/hero-mobile.svg'}
                alt="Học viên MindX Cần Thơ thực hành Robotics và Lập trình"
                className="block aspect-[4/5] w-full rounded-2xl object-cover sm:hidden"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs font-semibold text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-mindx-red" />
                  Học qua thực hành & dự án thực tế
                </span>
                <span className="rounded-full bg-mindx-orange-light px-3 py-1 font-bold text-orange-700">
                  153Q Trần Hưng Đạo, TP. Cần Thơ
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
