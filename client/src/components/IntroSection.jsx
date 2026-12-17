import { Lightbulb, BrainCircuit, Cpu, Wrench } from 'lucide-react';

const PILLAR_ICONS = [Lightbulb, BrainCircuit, Cpu, Wrench];

export function IntroSection({ intro, brand }) {
  const subMessages = brand?.subMessages || [
    'Khơi dậy tư duy sáng tạo.',
    'Phát triển tư duy logic và giải quyết vấn đề.',
    'Làm chủ công nghệ từ sớm.',
    'Học qua thực hành, dự án và trải nghiệm thực tế.',
  ];

  const stats = intro?.stats || [];

  return (
    <section id="gioi-thieu" className="bg-mindx-gray py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-mindx-red shadow-sm">
            Về MindX Cần Thơ
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-snug text-mindx-dark sm:text-3xl lg:text-4xl">
            {intro?.title || 'CÔNG NGHỆ KHÔNG CHỈ ĐỂ SỬ DỤNG, MÀ CÒN ĐỂ SÁNG TẠO.'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-700 sm:text-lg">
            {intro?.description}
          </p>
        </div>

        {/* 4 Core Sub-messages */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {subMessages.map((msg, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const isOrange = idx % 2 === 1;
            return (
              <div
                key={msg}
                className="group rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-mindx-red/40"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                    isOrange ? 'bg-mindx-orange-light text-mindx-orange' : 'bg-red-50 text-mindx-red'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-4 text-base font-bold leading-snug text-mindx-dark">{msg}</p>
              </div>
            );
          })}
        </div>

        {/* Highlight Strip */}
        {stats.length > 0 && (
          <div className="mt-8 grid gap-4 rounded-3xl bg-mindx-dark p-6 text-white sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
            {stats.map((stat, idx) => (
              <div key={`${stat.value}-${idx}`} className="border-l-2 border-mindx-orange pl-4">
                <div className="text-lg font-extrabold text-white sm:text-xl">{stat.value}</div>
                <div className="mt-1 text-xs text-neutral-300 sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
