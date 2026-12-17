import { Rocket, Layers, Users, Lightbulb, ClipboardCheck, Check } from 'lucide-react';

const ICON_MAP = {
  Rocket,
  Layers,
  Users,
  Lightbulb,
  ClipboardCheck,
};

export function WhyChooseSection({ whyChoose }) {
  const reasons = whyChoose?.reasons || [];

  return (
    <section id="vi-sao-chon" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-red-50 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-mindx-red">
              Giá trị giáo dục
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-mindx-dark sm:text-3xl lg:text-4xl">
              {whyChoose?.title || 'VÌ SAO PHỤ HUYNH CHỌN MINDX?'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              {whyChoose?.subtitle}
            </p>

            <div className="mt-6 rounded-3xl border border-orange-200 bg-mindx-orange-light/60 p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mindx-orange text-white">
                  <Check className="h-4 w-4" />
                </span>
                <p className="text-sm font-semibold leading-relaxed text-mindx-dark">
                  Ba/Mẹ luôn đồng hành cùng lộ trình phát triển của con thông qua báo cáo tiến độ và sản phẩm con tự tay tạo ra sau mỗi cấp độ.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Rocket;
              const isLastFull = reasons.length % 2 === 1 && idx === reasons.length - 1;
              return (
                <div
                  key={item.title}
                  className={`rounded-3xl border border-neutral-200 bg-mindx-gray/70 p-6 transition hover:border-mindx-red/40 hover:bg-white hover:shadow-card ${
                    isLastFull ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-mindx-red shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-mindx-dark">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
