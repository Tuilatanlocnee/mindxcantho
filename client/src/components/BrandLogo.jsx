export function BrandLogo({ compact = false, lightText = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mindx-red shadow-sm">
        <svg className="h-6 w-6" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6 24V8L16 17.5L26 8V24"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-mindx-orange" />
      </div>
      <div className="leading-tight">
        <div
          className={`text-lg font-extrabold tracking-tight ${
            lightText ? 'text-white' : 'text-mindx-dark'
          }`}
        >
          Mind<span className="text-mindx-red">X</span> Cần Thơ
        </div>
        {!compact && (
          <div
            className={`text-[11px] font-medium tracking-wide ${
              lightText ? 'text-neutral-300' : 'text-neutral-500'
            }`}
          >
            Trường Công Nghệ • Kỷ Nguyên Số
          </div>
        )}
      </div>
    </div>
  );
}
