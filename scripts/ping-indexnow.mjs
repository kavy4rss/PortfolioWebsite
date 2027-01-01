import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://kavyagrawal.vercel.app').replace(/\/+$/, '');
const KEY = process.env.INDEXNOW_KEY || 'e87e5612ef08f6ef00e5a4802d6a50fd';
const HOST = new URL(SITE_URL).host;
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('public/sitemap.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('Sitemap not found at public/sitemap.xml. Run npm run build first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean);

if (urlList.length === 0) {
  console.error('No <loc> URLs found in public/sitemap.xml.');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow submitted ${urlList.length} URLs for ${HOST} -> HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  const body = await res.text().catch(() => '');
  console.error(body.slice(0, 400));
  process.exit(1);
}
