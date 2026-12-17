import jwt from 'jsonwebtoken';

export function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({ message: 'Vui lòng đăng nhập quản trị viên.' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'mindx-can-tho-dev-secret';
    const payload = jwt.verify(token, secret);
    if (payload.role !== 'admin') {
      return res.status(403).json({ message: 'Không có quyền truy cập.' });
    }
    req.admin = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ.' });
  }
}
