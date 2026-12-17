import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react';
import { apiRequest } from '../../utils/api.js';
import { ImageField } from './ImageField.jsx';

const RESOURCE_CONFIG = {
  programs: {
    endpoint: '/api/admin/programs',
    heading: 'Quản lý Chương trình đào tạo',
    defaults: {
      slug: '',
      category: 'coding',
      categoryLabel: 'CODING – LẬP TRÌNH',
      title: '',
      tagline: '',
      ageRange: '8 – 15 tuổi',
      duration: 'Theo lộ trình cấp độ',
      image: '/images/program-coding.svg',
      summary: '',
      curriculum: [],
      outcomes: [],
      leadValue: 'Scratch',
      order: 10,
      isActive: true,
    },
  },
  projects: {
    endpoint: '/api/admin/projects',
    heading: 'Quản lý Sản phẩm học viên',
    defaults: {
      title: '',
      category: 'robotics',
      categoryLabel: 'Robotics',
      studentName: '',
      studentAge: '',
      programName: 'Robotics',
      description: '',
      image: '/images/project-robotics.svg',
      videoUrl: '',
      order: 10,
      isActive: true,
    },
  },
  activities: {
    endpoint: '/api/admin/activities',
    heading: 'Quản lý Hình ảnh hoạt động',
    defaults: {
      title: '',
      category: 'classroom',
      categoryLabel: 'Lớp học thực tế',
      caption: '',
      image: '/images/activity-workshop.svg',
      order: 10,
      isActive: true,
    },
  },
  faqs: {
    endpoint: '/api/admin/faqs',
    heading: 'Quản lý Câu hỏi thường gặp (FAQ)',
    defaults: {
      question: '',
      answer: '',
      order: 10,
      isActive: true,
    },
  },
};

export function CollectionsPanel({ resource, token }) {
  const cfg = RESOURCE_CONFIG[resource];
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await apiRequest(cfg.endpoint, { token });
      setItems(data.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setEditing(null);
    setError('');
    loadItems();
  }, [resource]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editing._id) {
        await apiRequest(`${cfg.endpoint}/${editing._id}`, {
          method: 'PUT',
          token,
          body: editing,
        });
      } else {
        await apiRequest(cfg.endpoint, {
          method: 'POST',
          token,
          body: editing,
        });
      }
      setEditing(null);
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xác nhận xóa mục này?')) return;
    try {
      await apiRequest(`${cfg.endpoint}/${id}`, { method: 'DELETE', token });
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const updateField = (field) => (value) => {
    const val = value?.target
      ? value.target.type === 'checkbox'
        ? value.target.checked
        : value.target.value
      : value;
    setEditing((prev) => ({ ...prev, [field]: val }));
  };

  const updateLinesField = (field) => (e) => {
    const arr = e.target.value
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    setEditing((prev) => ({ ...prev, [field]: arr }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold text-mindx-dark">{cfg.heading}</h3>
        <button
          type="button"
          onClick={() => setEditing({ ...cfg.defaults })}
          className="btn-primary py-2.5 text-xs"
        >
          <Plus className="h-4 w-4" />
          Thêm mới
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Editor Modal / Card */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border-2 border-mindx-red/40 bg-white p-6 shadow-soft"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-mindx-dark">
              {editing._id ? 'Chỉnh sửa mục' : 'Thêm mục mới'}
            </h4>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {resource === 'programs' && (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold">Slug (duy nhất)</label>
                  <input
                    required
                    value={editing.slug}
                    onChange={updateField('slug')}
                    placeholder="vd: scratch-nang-cao"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Nhóm chương trình</label>
                  <select
                    value={editing.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      const labelMap = {
                        robotics: 'ROBOTICS',
                        coding: 'CODING – LẬP TRÌNH',
                        'digital-art': 'DIGITAL ART – MỸ THUẬT SỐ',
                      };
                      setEditing((prev) => ({
                        ...prev,
                        category: val,
                        categoryLabel: labelMap[val] || prev.categoryLabel,
                      }));
                    }}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="robotics">Robotics</option>
                    <option value="coding">Coding – Lập trình</option>
                    <option value="digital-art">Digital Art – Mỹ thuật số</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold">Tên chương trình</label>
                  <input
                    required
                    value={editing.title}
                    onChange={updateField('title')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold">Độ tuổi phù hợp</label>
                  <input
                    required
                    value={editing.ageRange}
                    onChange={updateField('ageRange')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Thời lượng</label>
                  <input
                    value={editing.duration}
                    onChange={updateField('duration')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Giá trị chọn sẵn ở Form Lead</label>
                  <input
                    required
                    value={editing.leadValue}
                    onChange={updateField('leadValue')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold">Tóm tắt ngắn</label>
                <textarea
                  rows={2}
                  required
                  value={editing.summary}
                  onChange={updateField('summary')}
                  className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold">Nội dung học (mỗi dòng 1 ý)</label>
                  <textarea
                    rows={4}
                    value={(editing.curriculum || []).join('\n')}
                    onChange={updateLinesField('curriculum')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Sản phẩm học viên tạo ra (mỗi dòng 1 ý)</label>
                  <textarea
                    rows={4}
                    value={(editing.outcomes || []).join('\n')}
                    onChange={updateLinesField('outcomes')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <ImageField
                label="Ảnh minh họa chương trình"
                value={editing.image}
                onChange={updateField('image')}
                token={token}
              />
            </>
          )}

          {resource === 'projects' && (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold">Tên sản phẩm</label>
                  <input
                    required
                    value={editing.title}
                    onChange={updateField('title')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Danh mục</label>
                  <select
                    value={editing.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      const map = {
                        robotics: 'Robotics',
                        game: 'Game',
                        'web-app': 'Website & Ứng dụng',
                        'digital-art': 'Digital Art',
                      };
                      setEditing((prev) => ({
                        ...prev,
                        category: val,
                        categoryLabel: map[val] || prev.categoryLabel,
                      }));
                    }}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="robotics">Robot lắp ráp</option>
                    <option value="game">Game lập trình</option>
                    <option value="web-app">Website & Ứng dụng</option>
                    <option value="digital-art">Digital Art</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold">Tên học viên / Nhóm</label>
                  <input
                    required
                    value={editing.studentName}
                    onChange={updateField('studentName')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold">Độ tuổi học viên</label>
                  <input
                    value={editing.studentAge}
                    onChange={updateField('studentAge')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Khóa học</label>
                  <input
                    required
                    value={editing.programName}
                    onChange={updateField('programName')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Link video nhúng (YouTube embed - tùy chọn)</label>
                  <input
                    value={editing.videoUrl || ''}
                    onChange={updateField('videoUrl')}
                    placeholder="https://www.youtube.com/embed/..."
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold">Mô tả sản phẩm</label>
                <textarea
                  rows={2}
                  required
                  value={editing.description}
                  onChange={updateField('description')}
                  className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
              <ImageField
                label="Ảnh sản phẩm học viên"
                value={editing.image}
                onChange={updateField('image')}
                token={token}
              />
            </>
          )}

          {resource === 'activities' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold">Tiêu đề hoạt động</label>
                  <input
                    required
                    value={editing.title}
                    onChange={updateField('title')}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold">Phân loại hoạt động</label>
                  <select
                    value={editing.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      const map = {
                        classroom: 'Lớp học thực tế',
                        'teacher-student': 'Giáo viên & Học viên',
                        workshop: 'Workshop & Trải nghiệm',
                        'project-demo': 'Sản phẩm & Dự án tiêu biểu',
                      };
                      setEditing((prev) => ({
                        ...prev,
                        category: val,
                        categoryLabel: map[val] || prev.categoryLabel,
                      }));
                    }}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="classroom">Lớp học thực tế</option>
                    <option value="teacher-student">Giáo viên & Học viên</option>
                    <option value="workshop">Workshop & Trải nghiệm</option>
                    <option value="project-demo">Sản phẩm & Dự án tiêu biểu</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold">Mô tả ngắn</label>
                <textarea
                  rows={2}
                  value={editing.caption}
                  onChange={updateField('caption')}
                  className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
              <ImageField
                label="Ảnh hoạt động"
                value={editing.image}
                onChange={updateField('image')}
                token={token}
              />
            </>
          )}

          {resource === 'faqs' && (
            <>
              <div>
                <label className="text-xs font-bold">Câu hỏi</label>
                <input
                  required
                  value={editing.question}
                  onChange={updateField('question')}
                  className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold">Câu trả lời</label>
                <textarea
                  rows={3}
                  required
                  value={editing.answer}
                  onChange={updateField('answer')}
                  className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs font-bold">
                <input
                  type="checkbox"
                  checked={editing.isActive !== false}
                  onChange={updateField('isActive')}
                />
                Hiển thị trên website
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-bold">
                Thứ tự:
                <input
                  type="number"
                  value={editing.order ?? 0}
                  onChange={(e) => updateField('order')(Number(e.target.value))}
                  className="w-16 rounded-lg border border-neutral-300 px-2 py-1 text-xs"
                />
              </label>
            </div>
            <button type="submit" className="btn-primary py-2.5 text-xs">
              <Save className="h-4 w-4" />
              Lưu thay đổi
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="grid gap-3">
        {loading && items.length === 0 ? (
          <p className="text-sm text-neutral-500">Đang tải danh sách...</p>
        ) : (
          items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-14 w-20 shrink-0 rounded-xl border border-neutral-200 object-cover"
                  />
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-mindx-dark">
                      {item.title || item.question}
                    </span>
                    {item.categoryLabel && (
                      <span className="rounded-full bg-mindx-gray px-2.5 py-0.5 text-[11px] font-bold text-neutral-700">
                        {item.categoryLabel}
                      </span>
                    )}
                    {!item.isActive && (
                      <span className="rounded-full bg-neutral-200 px-2.5 py-0.5 text-[11px] font-bold text-neutral-600">
                        Đang ẩn
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-neutral-500">
                    {item.summary || item.description || item.caption || item.answer}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="inline-flex items-center gap-1 rounded-xl border border-neutral-300 px-3 py-1.5 text-xs font-bold hover:border-mindx-red hover:text-mindx-red"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="rounded-xl border border-neutral-200 p-1.5 text-neutral-400 hover:border-red-200 hover:text-red-600"
                  aria-label="Xóa"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
