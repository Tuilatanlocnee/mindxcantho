import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Settings,
  BookOpen,
  Trophy,
  Image as ImageIcon,
  HelpCircle,
  LogOut,
  ExternalLink,
  Lock,
} from 'lucide-react';
import { apiRequest } from '../utils/api.js';
import { BrandLogo } from '../components/BrandLogo.jsx';
import { LeadsPanel } from '../components/admin/LeadsPanel.jsx';
import { ConfigPanel } from '../components/admin/ConfigPanel.jsx';
import { CollectionsPanel } from '../components/admin/CollectionsPanel.jsx';

const TOKEN_KEY = 'mindx_cantho_admin_token';

const TABS = [
  { key: 'leads', label: 'Quản lý Lead', icon: Users },
  { key: 'config', label: 'Nội dung, Banner & Cài đặt', icon: Settings },
  { key: 'programs', label: 'Chương trình học', icon: BookOpen },
  { key: 'projects', label: 'Sản phẩm học viên', icon: Trophy },
  { key: 'activities', label: 'Hình ảnh hoạt động', icon: ImageIcon },
  { key: 'faqs', label: 'FAQ', icon: HelpCircle },
];

export function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('leads');
  const [loginForm, setLoginForm] = useState({ username: 'admin', password: '' });
  const [loginError, setLoginError] = useState('');
  const [checking, setChecking] = useState(Boolean(token));

  useEffect(() => {
    document.title = 'Quản trị MindX Cần Thơ (CMS & Lead)';
    if (!token) {
      setChecking(false);
      return;
    }

    apiRequest('/api/auth/me', { token })
      .then((res) => setUser(res.user))
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken('');
        setUser(null);
      })
      .finally(() => setChecking(false));
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: loginForm,
      });
      localStorage.setItem(TOKEN_KEY, res.token);
      setToken(res.token);
      setUser(res.user);
    } catch (err) {
      setLoginError(err.message || 'Đăng nhập thất bại.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setUser(null);
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mindx-gray">
        <p className="text-sm font-semibold text-neutral-600">Đang xác thực phiên quản trị...</p>
      </div>
    );
  }

  if (!token || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mindx-gray px-4">
        <div className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-8 shadow-soft">
          <div className="text-center">
            <BrandLogo />
            <h1 className="mt-5 text-xl font-extrabold text-mindx-dark">
              Đăng nhập Quản trị MindX Cần Thơ
            </h1>
            <p className="mt-1 text-xs text-neutral-500">
              Quản lý Lead đăng ký, xuất Excel và chỉnh sửa nội dung website
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-neutral-700">Tên đăng nhập</label>
              <input
                type="text"
                required
                value={loginForm.username}
                onChange={(e) => setLoginForm((p) => ({ ...p, username: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-mindx-red"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-neutral-700">Mật khẩu</label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="Nhập mật khẩu quản trị"
                className="mt-1 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-mindx-red"
              />
            </div>

            {loginError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {loginError}
              </div>
            )}

            <button type="submit" className="btn-primary w-full">
              <Lock className="h-4 w-4" />
              Đăng nhập CMS
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link to="/" className="text-xs font-semibold text-neutral-500 hover:text-mindx-red">
              ← Quay về trang chủ công khai
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mindx-gray">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo compact />
            <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-extrabold text-mindx-red">
              CMS & Lead Manager
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-2 text-xs font-bold text-mindx-dark hover:border-mindx-red hover:text-mindx-red"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Xem Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-mindx-dark px-3 py-2 text-xs font-bold text-white hover:bg-neutral-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              Đăng xuất
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-8">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-mindx-red text-white'
                    : 'bg-mindx-gray text-mindx-dark hover:bg-neutral-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'leads' && <LeadsPanel token={token} />}
        {activeTab === 'config' && <ConfigPanel token={token} />}
        {['programs', 'projects', 'activities', 'faqs'].includes(activeTab) && (
          <CollectionsPanel resource={activeTab} token={token} />
        )}
      </main>
    </div>
  );
}
