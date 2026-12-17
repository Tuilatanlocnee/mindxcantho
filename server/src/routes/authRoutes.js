import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import { AdminUser } from '../models/AdminUser.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Quá nhiều lần thử đăng nhập. Vui lòng đợi 15 phút.' },
});

router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const username = String(req.body?.username || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!username || !password) {
      return res.status(400).json({ message: 'Vui lòng nhập tên đăng nhập và mật khẩu.' });
    }

    const user = await AdminUser.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'Tên đăng nhập hoặc mật khẩu chưa chính xác.' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: 'Tên đăng nhập hoặc mật khẩu chưa chính xác.' });
    }

    const secret = process.env.JWT_SECRET || 'mindx-can-tho-dev-secret';
    const token = jwt.sign(
      { sub: String(user._id), username: user.username, fullName: user.fullName, role: user.role },
      secret,
      { expiresIn: '24h' }
    );

    return res.json({
      token,
      user: {
        username: user.username,
        fullName: user.fullName,
        role: user.role,
      },
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/me', requireAdminAuth, (req, res) => {
  res.json({ user: req.admin });
});

export default router;
