import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';
const BASE_URL = (process.env.APP_URL || 'https://sketzapedia.com').replace(/\/+$/, '');

// Static SEO catalog for server-side meta injection & sitemap generation
const SEO_CATEGORIES = [
  { slug: 'bisnis-produktivitas', title: 'Bisnis & Produktivitas', desc: 'Tools bisnis gratis untuk penawaran harga, invoice, laba bersih, tarif freelance, dan gaji lembur.' },
  { slug: 'konstruksi-properti', title: 'Konstruksi & Properti', desc: 'Kalkulator material bangunan, RAB renovasi, keramik lantai, dan kebutuhan cat rumah.' },
  { slug: 'desain-kreatif', title: 'Desain & Kreatif', desc: 'Generator palet warna brand, ukuran media sosial, font pairing, dan kalkulator cetak.' },
  { slug: 'marketing-konten', title: 'Marketing & Konten', desc: 'Kalkulator harga jual marketplace, promo bundle, dan content brief generator.' },
  { slug: 'kehidupan-keuangan', title: 'Kehidupan & Keuangan', desc: 'Simulasi cicilan pinjaman, biaya perjalanan, anggaran acara, dan tagihan listrik PLN.' },
];

const SEO_TOOLS: Record<string, { title: string; desc: string }> = {
  'quotation-generator': { title: 'Quotation Generator Online Gratis – SKETZAPEDIA', desc: 'Buat surat penawaran harga (SPH) profesional lengkap dengan diskon, PPN, preview langsung, dan ekspor PDF.' },
  'invoice-receipt-generator': { title: 'Invoice & Receipt Generator Gratis – SKETZAPEDIA', desc: 'Buat faktur tagihan invoice dan kuitansi pembayaran resmi dengan status bayar dan ekspor PDF.' },
  'business-profit-calculator': { title: 'Business Profit Calculator & BEP – SKETZAPEDIA', desc: 'Hitung HPP, laba kotor, laba bersih, margin keuntungan, dan break-even point usaha Anda.' },
  'freelance-fee-calculator': { title: 'Freelance Fee Calculator – SKETZAPEDIA', desc: 'Tentukan tarif jasa per jam dan harga proyek freelance berdasarkan target penghasilan bulanan.' },
  'salary-overtime-calculator': { title: 'Salary & Overtime Calculator – SKETZAPEDIA', desc: 'Estimasi upah lembur dan take-home pay bulanan dengan asumsi pengali yang bisa diubah.' },
  'material-estimator': { title: 'Material Estimator Bangunan – SKETZAPEDIA', desc: 'Estimasi kebutuhan semen, pasir, bata, dan split beserta cadangan waste dan koefisien custom.' },
  'renovation-budget-planner': { title: 'Renovation Budget Planner (RAB) – SKETZAPEDIA', desc: 'Rencanakan anggaran renovasi rumah dengan item pekerjaan dan harga satuan editable.' },
  'tile-flooring-calculator': { title: 'Tile & Flooring Calculator – SKETZAPEDIA', desc: 'Hitung jumlah keping dan dus keramik atau granit lantai lengkap dengan estimasi biaya.' },
  'paint-coverage-calculator': { title: 'Paint Coverage Calculator – SKETZAPEDIA', desc: 'Hitung kebutuhan liter dan biaya cat tembok dengan pengurangan luas pintu serta jendela.' },
  'brand-color-generator': { title: 'Brand Color Generator HEX & RGB – SKETZAPEDIA', desc: 'Bangun palet warna harmonis, cek kontras WCAG, salin kode HEX/RGB, dan ekspor CSS.' },
  'social-media-size-finder': { title: 'Social Media Size Finder – SKETZAPEDIA', desc: 'Panduan ukuran gambar dan video terbaru Instagram, TikTok, Facebook, YouTube, serta unduh PNG.' },
  'font-pairing-generator': { title: 'Font Pairing Generator – SKETZAPEDIA', desc: 'Uji kombinasi heading dan body font Google Fonts secara langsung dan salin kode CSS.' },
  'print-layout-calculator': { title: 'Print Layout Calculator – SKETZAPEDIA', desc: 'Hitung ukuran cetak dengan bleed, safe margin, resolusi DPI, dan isi per lembar A3+.' },
  'product-pricing-calculator': { title: 'Product Pricing Calculator Marketplace – SKETZAPEDIA', desc: 'Hitung harga jual produk ideal dengan potongan admin marketplace, afiliasi, dan target profit.' },
  'promo-bundle-calculator': { title: 'Promo & Bundle Calculator – SKETZAPEDIA', desc: 'Simulasi diskon, harga bundle, penghematan pembeli, dan laba setelah promosi.' },
  'content-brief-generator': { title: 'Content Brief Generator – SKETZAPEDIA', desc: 'Susun ide headline, hook pembuka, kerangka caption, dan CTA terstruktur untuk konten.' },
  'loan-simulator': { title: 'Cicilan & Loan Simulator – SKETZAPEDIA', desc: 'Simulasikan cicilan pinjaman metode Flat, Efektif, dan Anuitas lengkap dengan tabel angsuran.' },
  'travel-cost-calculator': { title: 'Travel Cost Calculator – SKETZAPEDIA', desc: 'Hitung biaya BBM, tol, parkir, pengeluaran perjalanan darat, dan patungan per orang.' },
  'event-budget-planner': { title: 'Event Budget Planner – SKETZAPEDIA', desc: 'Rencanakan anggaran acara pernikahan, seminar, ulang tahun, dan gathering secara terstruktur.' },
  'electricity-cost-calculator': { title: 'Electricity Cost Calculator PLN – SKETZAPEDIA', desc: 'Perkirakan pemakaian kWh dan tagihan listrik PLN bulanan dari peralatan rumah Anda.' },
};

const SEO_ARTICLES = [
  'cara-membuat-surat-penawaran-harga',
  'cara-menghitung-keuntungan-usaha',
  'cara-menghitung-kebutuhan-material-bangunan',
  'cara-membuat-invoice-profesional',
  'panduan-menghitung-harga-jasa-desain',
  'cara-menghitung-kebutuhan-cat-rumah',
  'panduan-menghitung-biaya-renovasi',
  'cara-menghitung-harga-jual-produk',
];

const SEO_PAGES = [
  { slug: 'tentang-kami', title: 'Tentang Kami – SKETZAPEDIA', desc: 'Mengenal Sketzapedia, platform 20 online tools gratis untuk pengguna Indonesia.' },
  { slug: 'kontak-kami', title: 'Kontak Kami – SKETZAPEDIA', desc: 'Hubungi tim Sketzapedia untuk saran, koreksi rumus, atau kerja sama.' },
  { slug: 'kebijakan-privasi', title: 'Kebijakan Privasi – SKETZAPEDIA', desc: 'Penjelasan transparan mengenai pemrosesan data lokal dan privasi di Sketzapedia.' },
  { slug: 'disclaimer', title: 'Disclaimer – SKETZAPEDIA', desc: 'Batasan estimasi kalkulator konstruksi, keuangan, dan dokumen di Sketzapedia.' },
  { slug: 'syarat-ketentuan', title: 'Syarat & Ketentuan – SKETZAPEDIA', desc: 'Ketentuan penggunaan gratis dan hak kekayaan intelektual di Sketzapedia.' },
];

// Simple in-memory rate limiter for API endpoints
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function apiRateLimiter(req: Request, res: Response, next: NextFunction): void {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + 60_000 });
    return next();
  }
  bucket.count += 1;
  if (bucket.count > 120) {
    res.status(429).json({ error: 'Terlalu banyak permintaan. Coba lagi sebentar.' });
    return;
  }
  next();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveRouteSeo(urlPath: string): { title: string; desc: string; noIndex?: boolean } {
  const clean = urlPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (clean === '/admin') {
    return { title: 'Admin CMS – SKETZAPEDIA', desc: 'Area administrator Sketzapedia.', noIndex: true };
  }
  if (clean === '/tools') {
    return { title: 'Direktori 20 Online Tools Gratis – SKETZAPEDIA', desc: 'Jelajahi seluruh 20 online tools gratis di Sketzapedia.' };
  }
  if (clean.startsWith('/tools/')) {
    const slug = clean.slice('/tools/'.length);
    if (SEO_TOOLS[slug]) return SEO_TOOLS[slug];
  }
  if (clean.startsWith('/kategori/')) {
    const slug = clean.slice('/kategori/'.length);
    const cat = SEO_CATEGORIES.find((c) => c.slug === slug);
    if (cat) return { title: `${cat.title} – Online Tools | SKETZAPEDIA`, desc: cat.desc };
  }
  const pg = SEO_PAGES.find((p) => `/${p.slug}` === clean);
  if (pg) return { title: pg.title, desc: pg.desc };
  return {
    title: 'SKETZAPEDIA – 20 Online Tools Gratis untuk Bisnis & Produktivitas',
    desc: 'Gunakan 20 alat bantu online gratis di Sketzapedia untuk bisnis, konstruksi, desain, marketing, dan aktivitas sehari-hari di Indonesia.',
  };
}

function injectMeta(html: string, reqPath: string): string {
  const seo = resolveRouteSeo(reqPath);
  const safeTitle = escapeHtml(seo.title);
  const safeDesc = escapeHtml(seo.desc);
  const canonical = `${BASE_URL}${reqPath.split('?')[0] || '/'}`;

  let out = html.replace(/<title>.*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`,
  );

  const extraTags = [
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    seo.noIndex ? '<meta name="robots" content="noindex,nofollow" />' : '<meta name="robots" content="index,follow" />',
  ].join('\n    ');

  return out.replace('</head>', `    ${extraTags}\n  </head>`);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  // Baseline security headers (no X-Frame-Options because preview runs in iframe)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', apiRateLimiter, (_req, res) => {
    res.json({ status: 'ok', service: 'sketzapedia' });
  });

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${BASE_URL}/sitemap.xml\n`,
    );
  });

  app.get('/ads.txt', (_req, res) => {
    const pubId = (process.env.ADSENSE_PUBLISHER_ID || '').trim();
    if (/^ca-pub-\d{10,20}$/.test(pubId)) {
      const numeric = pubId.replace(/^ca-/, '');
      res.type('text/plain').send(`google.com, ${numeric}, DIRECT, f08c47fec0942fa0\n`);
      return;
    }
    res.type('text/plain').send('# Google AdSense belum diaktifkan. Isi ADSENSE_PUBLISHER_ID atau atur melalui Admin CMS setelah persetujuan.\n');
  });

  app.get('/sitemap.xml', (_req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    const urls = [
      { loc: `${BASE_URL}/`, priority: '1.0' },
      { loc: `${BASE_URL}/tools`, priority: '0.9' },
      { loc: `${BASE_URL}/kategori`, priority: '0.8' },
      { loc: `${BASE_URL}/artikel`, priority: '0.8' },
      ...SEO_CATEGORIES.map((c) => ({ loc: `${BASE_URL}/kategori/${c.slug}`, priority: '0.8' })),
      ...Object.keys(SEO_TOOLS).map((s) => ({ loc: `${BASE_URL}/tools/${s}`, priority: '0.9' })),
      ...SEO_ARTICLES.map((s) => ({ loc: `${BASE_URL}/artikel/${s}`, priority: '0.7' })),
      ...SEO_PAGES.map((p) => ({ loc: `${BASE_URL}/${p.slug}`, priority: '0.5' })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`,
      )
      .join('\n')}\n</urlset>\n`;

    res.type('application/xml').send(xml);
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(url, html);
        html = injectMeta(html, url);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, { index: false }));
    app.use('*', (req, res) => {
      const indexPath = path.resolve(distPath, 'index.html');
      const rawHtml = fs.readFileSync(indexPath, 'utf-8');
      res.status(200).set({ 'Content-Type': 'text/html' }).end(injectMeta(rawHtml, req.originalUrl));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SKETZAPEDIA server running on http://localhost:${PORT}`);
  });
}

startServer();
