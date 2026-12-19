import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REGION_ROUTES } from '../src/i18n/config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, '..');
const apiDataDir = path.resolve(frontendRoot, '..', 'sigmoid-auto-api', 'app', 'data');
const blogJsonPath = path.join(apiDataDir, 'blog.json');
const sitemapPath = path.join(frontendRoot, 'public', 'sitemap.xml');
const fallbackDataPath = path.join(frontendRoot, 'src', 'data', 'fallbackData.json');

const SITE_URL = 'https://sigmoidauto.com';
const TODAY = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  { loc: '/', changefreq: 'weekly', priority: '1.0', lastmod: TODAY },
  ...Object.keys(REGION_ROUTES).map((slug) => ({
    loc: `/${slug}`,
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: TODAY,
  })),
  { loc: '/blog', changefreq: 'weekly', priority: '0.8', lastmod: TODAY },
  { loc: '/careers', changefreq: 'weekly', priority: '0.7', lastmod: TODAY },
  { loc: '/privacy', changefreq: 'yearly', priority: '0.3', lastmod: '2025-05-01' },
  { loc: '/terms', changefreq: 'yearly', priority: '0.3', lastmod: '2025-05-01' },
];

let blogRoutes = [];
if (fs.existsSync(blogJsonPath)) {
  const posts = JSON.parse(fs.readFileSync(blogJsonPath, 'utf-8'));
  blogRoutes = posts.map((post) => ({
    loc: `/blog/${post.slug}`,
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: /^\d{4}-\d{2}-\d{2}$/.test(post.date) ? post.date : TODAY,
  }));

  const readJson = (file) => JSON.parse(fs.readFileSync(path.join(apiDataDir, file), 'utf-8'));
  const blogPosts = posts;
  const fallback = {
    services: readJson('services.json'),
    testimonials: readJson('testimonials.json'),
    team: readJson('team.json'),
    blogs: blogPosts.map(({ content: _content, ...summary }) => summary),
    blogBySlug: Object.fromEntries(blogPosts.map((p) => [p.slug, p])),
    contact: readJson('contact.json'),
    jobs: readJson('careers.json').filter((job) => job.is_active),
    portfolio: readJson('portfolio.json'),
    stats: readJson('stats.json'),
    process: readJson('process.json'),
    about: readJson('about.json'),
  };
  fs.writeFileSync(fallbackDataPath, JSON.stringify(fallback, null, 2) + '\n', 'utf-8');
  console.log('Generated src/data/fallbackData.json');
} else if (fs.existsSync(sitemapPath)) {
  console.log('blog.json not found; keeping existing sitemap.xml and fallbackData.json');
  process.exit(0);
}

const allRoutes = [...staticRoutes, ...blogRoutes];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(sitemapPath, xml, 'utf-8');
console.log(`Generated sitemap.xml with ${allRoutes.length} URLs`);
