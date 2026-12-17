import { CheckCircle2, Sparkles, Clock, Users, Cpu, Code2, Palette } from 'lucide-react';

const GROUP_META = [
  {
    key: 'robotics',
    code: 'A. ROBOTICS',
    title: 'A. ROBOTICS',
    subtitle:
      'Làm quen tư duy công nghệ, lắp ráp và lập trình robot, phát triển tư duy logic, sáng tạo và giải quyết vấn đề qua dự án thực tế.',
    icon: Cpu,
    badgeClass: 'bg-red-50 text-mindx-red border-red-200',
  },
  {
    key: 'coding',
    code: 'B. CODING – LẬP TRÌNH',
    title: 'B. CODING – LẬP TRÌNH',
    subtitle:
      'Lộ trình 5 cấp độ bài bản từ Scratch nền tảng đến Game Creator, App Producer, Website Developer và Computer Scientist.',
    icon: Code2,
    badgeClass: 'bg-neutral-100 text-mindx-dark border-neutral-200',
  },
  {
    key: 'digital-art',
    code: 'C. DIGITAL ART – MỸ THUẬT SỐ',
    title: 'C. DIGITAL ART – MỸ THUẬT SỐ',
    subtitle:
      'Visual Thinking, Visual Art và Game Art — phát triển tư duy thẩm mỹ và khả năng sáng tạo thông qua công cụ thiết kế số.',
    icon: Palette,
    badgeClass: 'bg-mindx-orange-light text-orange-700 border-orange-200',
  },
];

function ProgramCard({ program, indexNumber, onSelectProgram }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:border-mindx-red/40">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-mindx-gray">
        <img
          src={program.image}
          alt={program.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-mindx-dark shadow-sm backdrop-blur">
            {indexNumber ? `${indexNumber}. ${program.categoryLabel}` : program.categoryLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-neutral-600">
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 font-bold text-mindx-red">
            <Users className="h-3.5 w-3.5" />
            Độ tuổi: {program.ageRange}
          </span>
          {program.duration && (
            <span className="inline-flex items-center gap-1 rounded-full bg-mindx-gray px-3 py-1 text-neutral-700">
              <Clock className="h-3.5 w-3.5 text-mindx-orange" />
              {program.duration}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-extrabold text-mindx-dark">{program.title}</h3>
        <p className="mt-1.5 text-sm font-medium text-neutral-600">{program.tagline || program.summary}</p>

        {/* Nội dung học */}
        <div className="mt-5">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-mindx-dark">
            Nội dung học
          </h4>
          <ul className="mt-2 space-y-1.5">
            {(program.curriculum || []).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-neutral-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mindx-red" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sản phẩm học viên có thể tạo ra */}
        <div className="mt-5 rounded-2xl bg-mindx-gray p-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-orange-700">
            Sản phẩm học viên có thể tạo ra
          </h4>
          <ul className="mt-2 space-y-1.5">
            {(program.outcomes || []).map((out, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm font-medium text-mindx-dark">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-mindx-orange" />
                <span>{out}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-2">
          <button
            type="button"
            onClick={() => onSelectProgram(program.leadValue || program.title)}
            className="btn-primary w-full"
          >
            Đăng ký tư vấn
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProgramsSection({ programs, activeTab, onTabChange, onSelectProgram }) {
  const tabs = [
    { key: 'all', label: 'Tất cả chương trình' },
    { key: 'robotics', label: 'A. Robotics' },
    { key: 'coding', label: 'B. Coding – Lập trình' },
    { key: 'digital-art', label: 'C. Digital Art' },
  ];

  const visibleGroups = GROUP_META.filter(
    (group) => activeTab === 'all' || group.key === activeTab
  );

  return (
    <section id="chuong-trinh" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-red-50 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-mindx-red">
            Chương trình đào tạo
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-mindx-dark sm:text-3xl lg:text-4xl">
            KHÁM PHÁ CÁC CHƯƠNG TRÌNH ĐÀO TẠO
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Lựa chọn lộ trình phù hợp với độ tuổi, sở thích và định hướng phát triển tư duy của con.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  isActive
                    ? 'bg-mindx-red text-white shadow-sm'
                    : 'border border-neutral-200 bg-mindx-gray text-mindx-dark hover:border-mindx-orange hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Program Groups */}
        <div className="mt-12 space-y-14">
          {visibleGroups.map((group) => {
            const groupPrograms = programs.filter((p) => p.category === group.key);
            if (groupPrograms.length === 0) return null;
            const GroupIcon = group.icon;

            return (
              <div key={group.key}>
                <div className="mb-6 flex flex-col justify-between gap-3 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
                  <div>
                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-extrabold ${group.badgeClass}`}
                    >
                      <GroupIcon className="h-4 w-4" />
                      <span>{group.code}</span>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm text-neutral-600 sm:text-base">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-neutral-500">
                    {groupPrograms.length} lộ trình học
                  </span>
                </div>

                <div
                  className={`grid gap-6 ${
                    groupPrograms.length === 1
                      ? 'lg:grid-cols-1 max-w-3xl mx-auto'
                      : groupPrograms.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {groupPrograms.map((prog, idx) => (
                    <ProgramCard
                      key={prog._id || prog.slug}
                      program={prog}
                      indexNumber={group.key === 'coding' ? idx + 1 : null}
                      onSelectProgram={onSelectProgram}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
