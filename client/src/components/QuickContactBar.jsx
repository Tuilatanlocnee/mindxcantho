import { Phone, MessageCircle } from 'lucide-react';

export function QuickContactBar({ contact, onClickRegister }) {
  const rawPhone = contact?.hotline || '';
  const hasRealPhone = rawPhone && !rawPhone.includes('[Cập nhật');
  const telHref = hasRealPhone ? `tel:${rawPhone.replace(/\s+/g, '')}` : '#dang-ky';

  const zaloUrl = contact?.zaloUrl || 'https://zalo.me/';
  const messengerUrl = contact?.messengerUrl || 'https://m.me/';

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {/* Zalo */}
      <a
        href={zaloUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Nhắn Zalo MindX Cần Thơ"
        title="Chat Zalo MindX Cần Thơ"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white shadow-lg transition hover:scale-105"
      >
        Zalo
      </a>

      {/* Messenger */}
      <a
        href={messengerUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Nhắn Messenger MindX Cần Thơ"
        title="Chat Messenger MindX Cần Thơ"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-mindx-orange text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      {/* Call / Quick Consult */}
      {hasRealPhone ? (
        <a
          href={telHref}
          aria-label="Gọi Hotline MindX Cần Thơ"
          title={`Gọi ngay ${rawPhone}`}
          className="flex h-12 items-center gap-2 rounded-full bg-mindx-red px-4 text-xs font-extrabold text-white shadow-lg transition hover:scale-105"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">{rawPhone}</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={onClickRegister}
          aria-label="Gọi tư vấn MindX Cần Thơ"
          title="Đăng ký tư vấn nhanh"
          className="flex h-12 items-center gap-2 rounded-full bg-mindx-red px-4 text-xs font-extrabold text-white shadow-lg transition hover:scale-105"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Tư vấn ngay</span>
        </button>
      )}
    </div>
  );
}
