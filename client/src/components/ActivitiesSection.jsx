import { useState } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';

export function ActivitiesSection({ activities }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section id="hoat-dong" className="bg-mindx-gray py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-mindx-red shadow-sm">
              <Camera className="h-3.5 w-3.5" />
              Không gian & Trải nghiệm
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-mindx-dark sm:text-3xl lg:text-4xl">
              HÌNH ẢNH HOẠT ĐỘNG TẠI MINDX CẦN THƠ
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-600">
            Lớp học thực tế, giờ hướng dẫn của giáo viên, workshop công nghệ và những buổi trình bày sản phẩm đầy tự hào.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((item) => (
            <button
              key={item._id || item.title}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white text-left shadow-card transition duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-mindx-dark/85 px-3 py-1 text-[11px] font-bold text-white">
                  {item.categoryLabel}
                </span>
                <span className="absolute bottom-3 right-3 rounded-full bg-white/90 p-2 text-mindx-dark opacity-0 shadow transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-extrabold text-mindx-dark sm:text-base">{item.title}</h3>
                {item.caption && (
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{item.caption}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5">
              <div>
                <span className="text-xs font-bold uppercase text-mindx-red">
                  {lightboxItem.categoryLabel}
                </span>
                <h3 className="font-extrabold text-mindx-dark">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="rounded-xl p-2 text-neutral-500 hover:bg-neutral-100"
                aria-label="Đóng ảnh"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[70vh] w-full bg-neutral-100 object-contain"
            />
            {lightboxItem.caption && (
              <p className="px-6 py-4 text-sm text-neutral-700">{lightboxItem.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
