import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage.jsx';
import { LegalPage } from './pages/LegalPage.jsx';
import { AdminPage } from './pages/AdminPage.jsx';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/chinh-sach-bao-mat" element={<LegalPage type="privacy" />} />
        <Route path="/dieu-khoan-su-dung" element={<LegalPage type="terms" />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
