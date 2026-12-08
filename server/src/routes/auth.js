import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Try again in 15 minutes.' },
});

router.post(
  '/login',
  loginLimiter,
  asyncHandler(async (req, res) => {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const expectedUser = process.env.ADMIN_USERNAME || 'aadhar41';
    const expectedHash = process.env.ADMIN_PASSWORD_HASH || '';

    const userMatch = username.trim() === expectedUser;
    const passMatch = expectedHash ? await bcrypt.compare(String(password), expectedHash) : false;

    if (!userMatch || !passMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { sub: expectedUser, role: 'admin' },
      process.env.JWT_SECRET,
      { algorithm: 'HS256', expiresIn: '8h' }
    );

    res.json({ token, user: { username: expectedUser } });
  })
);

router.get('/me', (req, res) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return res.status(401).json({ authenticated: false });
  try {
    const payload = jwt.verify(header.slice(7).trim(), process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    });
    res.json({ authenticated: true, user: { username: payload.sub } });
  } catch {
    res.status(401).json({ authenticated: false });
  }
});

export default router;
