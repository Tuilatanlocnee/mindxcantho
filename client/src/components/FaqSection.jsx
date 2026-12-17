import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FaqSection({ faqs, onClickRegister }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-mindx-gray py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-mindx-red shadow-sm">
            <HelpCircle className="h-3.5 w-3.5" />
            Giải đáp thắc mắc
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-mindx-dark sm:text-3xl lg:text-4xl">
            CÂU HỎI THƯỜNG GẶP (FAQ)
          </h2>
          <p className="mt-3 text-sm text-neutral-600 sm:text-base">
            Những thông tin phụ huynh thường quan tâm trước khi cho con bắt đầu học công nghệ tại MindX Cần Thơ.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq._id || faq.question}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-extrabold text-mindx-dark transition hover:text-mindx-red"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-mindx-red transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-neutral-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-neutral-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button type="button" onClick={onClickRegister} className="btn-accent">
            Vẫn còn thắc mắc? Đăng ký để tư vấn viên gọi hỗ trợ miễn phí
          </button>
        </div>
      </div>
    </section>
  );
}
