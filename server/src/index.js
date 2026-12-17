import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { connectDatabase } from './config/db.js';
import { seedDatabaseIfEmpty } from './services/seedService.js';
import { startEmailRetryWorker } from './services/emailService.js';
import publicRoutes from './routes/publicRoutes.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 5000);
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const PUBLIC_SITE_URL = (process.env.PUBLIC_SITE_URL || CLIENT_URL).replace(/\/$/, '');

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);
app.use(compression());
app.use(
  cors({
    origin: [CLIENT_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

// Uploaded CMS media assets
const uploadsDir = path.resolve(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir, { maxAge: '7d' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'mindx-cantho-api' });
});

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send(
    `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${PUBLIC_SITE_URL}/sitemap.xml\n`
  );
});

app.get('/sitemap.xml', (_req, res) => {
  const routes = ['', '/chinh-sach-bao-mat', '/dieu-khoan-su-dung'];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${PUBLIC_SITE_URL}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '' ? '1.0' : '0.5'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
  res.type('application/xml').send(xml);
});

app.use('/api/public', publicRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Serve built Vite client in production when dist exists
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, { maxAge: '7d' }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
      return next();
    }
    return res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    message: err.message || 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.',
  });
});

async function bootstrap() {
  await connectDatabase(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mindx_can_tho');
  await seedDatabaseIfEmpty();
  startEmailRetryWorker();

  app.listen(PORT, () => {
    console.log(`[Server] MindX Cần Thơ API running at http://localhost:${PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error('[Server] Startup failed:', error);
  process.exit(1);
});
