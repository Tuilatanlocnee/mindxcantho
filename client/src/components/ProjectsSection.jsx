import { useState } from 'react';
import { Play, X, Award } from 'lucide-react';

const PROJECT_FILTERS = [
  { key: 'all', label: 'Tất cả sản phẩm' },
  { key: 'robotics', label: 'Robot lắp ráp' },
  { key: 'game', label: 'Game lập trình' },
  { key: 'web-app', label: 'Website & Ứng dụng' },
  { key: 'digital-art', label: 'Tranh Digital Art' },
];

export function ProjectsSection({ projects }) {
  const [filter, setFilter] = useState('all');
  const [activeVideoProject, setActiveVideoProject] = useState(null);

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((item) => item.category === filter);

  return (
    <section id="san-pham" className="bg-mindx-gray py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-mindx-orange shadow-sm">
            Thành quả thực tế
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-mindx-dark sm:text-3xl lg:text-4xl">
            SẢN PHẨM HỌC VIÊN MINDX CẦN THƠ
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Từ robot tự hành, trò chơi 2D, website & ứng dụng tiện ích đến các tác phẩm Digital Art giàu sáng tạo do chính học viên tự tay xây dựng.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {PROJECT_FILTERS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                filter === tab.key
                  ? 'bg-mindx-dark text-white'
                  : 'bg-white text-mindx-dark border border-neutral-200 hover:border-mindx-red'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProjects.map((project) => (
            <article
              key={project._id || project.title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-card transition duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-mindx-red px-3 py-1 text-[11px] font-bold text-white">
                  {project.categoryLabel}
                </span>

                {project.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setActiveVideoProject(project)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-mindx-dark/90 px-3 py-1.5 text-xs font-bold text-white backdrop-blur transition hover:bg-mindx-orange"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Xem video
                  </button>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-extrabold leading-snug text-mindx-dark">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {project.description}
                </p>

                <div className="mt-4 border-t border-neutral-100 pt-3 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-mindx-dark">
                    <Award className="h-4 w-4 text-mindx-orange" />
                    <span>
                      {project.studentName}
                      {project.studentAge ? ` (${project.studentAge})` : ''}
                    </span>
                  </div>
                  <div className="mt-0.5 text-neutral-500">Khóa học: {project.programName}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeVideoProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveVideoProject(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <div>
                <h3 className="font-extrabold text-mindx-dark">{activeVideoProject.title}</h3>
                <p className="text-xs text-neutral-500">{activeVideoProject.studentName}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoProject(null)}
                className="rounded-xl p-2 text-neutral-500 hover:bg-neutral-100"
                aria-label="Đóng video"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={activeVideoProject.videoUrl}
                title={activeVideoProject.title}
                className="h-full w-full"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
