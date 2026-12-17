import { useState } from 'react';
import { Upload } from 'lucide-react';
import { apiRequest } from '../../utils/api.js';

export function ImageField({ label, value, onChange, token }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image', file);
      const data = await apiRequest('/api/admin/upload', {
        method: 'POST',
        token,
        body: formData,
      });
      onChange(data.url);
    } catch (err) {
      setError(err.message || 'Tải ảnh thất bại');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      {label && <label className="block text-xs font-bold text-neutral-700">{label}</label>}
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... hoặc URL ảnh"
          className="min-w-[200px] flex-1 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-mindx-red"
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-neutral-300 bg-mindx-gray px-3 py-2 text-xs font-bold text-mindx-dark transition hover:border-mindx-red">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? 'Đang tải...' : 'Tải ảnh lên'}</span>
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>
      </div>
      {value && (
        <img
          src={value}
          alt="Xem trước"
          className="mt-2 h-20 w-36 rounded-xl border border-neutral-200 bg-neutral-50 object-cover"
        />
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
