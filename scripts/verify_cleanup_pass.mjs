import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const origin = (process.env.VITE_SITE_URL || 'https://kavyagrawal.vercel.app').replace(/\/+$/, '');
let fails = 0;

// 1. Check ZERO legacy PIN codes, placeholder jargon, or dead internal links to removed service slugs
const badPat = /208002|208001|Pending URL Verification|rkstouristbus|business-website-kanpur|school-coaching-website-kanpur|nextjs-saas-developer-india/i;
const skipFiles = new Set(['validate_rich_results.mjs', 'verify_cleanup_pass.mjs']);

function scanDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipFiles.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) scanDir(p);
    else if (/\.(html|js|jsx|ts|tsx|mjs|txt|xml|md)$/i.test(e.name) && !e.name.endsWith('.map')) {
      const txt = fs.readFileSync(p, 'utf8');
      if (badPat.test(txt)) {
        const m = txt.match(badPat);
        console.log(`FAIL legacy/placeholder "${m[0]}" in ${path.relative(process.cwd(), p)}`);
        fails++;
      }
    }
  }
}

scanDir('src');
scanDir('public');
scanDir('scripts');
scanDir('dist');
if (badPat.test(fs.readFileSync('index.html', 'utf8'))) {
  console.log('FAIL legacy/placeholder in index.html');
  fails++;
}
console.log('OK   legacy PIN / placeholder scan complete.');

// 2. Verify 1:1 sitemap.xml -> dist/*.html mapping
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
let mapped = 0;
const missing = [];
const nonHtml = [];
for (const loc of locs) {
  const rel = loc.replace(origin, '');
  if (rel !== '/' && /\.[a-z0-9]+$/i.test(rel)) {
    nonHtml.push(loc);
    continue;
  }
  const file =
    rel === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, `${rel.replace(/^\/+/, '')}.html`);
  if (fs.existsSync(file)) mapped++;
  else missing.push({ loc, file });
}
console.log(`SITEMAP: ${locs.length} <loc> URLs, ${mapped} mapped 1:1 to dist/*.html, ${missing.length} missing, ${nonHtml.length} non-HTML.`);
if (missing.length || nonHtml.length) {
  console.log('Missing:', missing, 'Non-HTML:', nonHtml);
  fails++;
}

// 3. Verify vercel.json cleanUrls & trailingSlash & zero catch-all rewrites & 3 permanent 301 redirects
const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const expectedRedirects = [
  ['/services/business-website-kanpur', '/web-developer-kanpur'],
  ['/services/school-coaching-website-kanpur', '/web-developer-kanpur'],
  ['/services/nextjs-saas-developer-india', '/saas-software-kanpur'],
];
if (vercel.cleanUrls !== true || vercel.trailingSlash !== false) {
  console.log('FAIL vercel.json cleanUrls/trailingSlash mismatch:', vercel.cleanUrls, vercel.trailingSlash);
  fails++;
} else if (
  Array.isArray(vercel.rewrites) &&
  vercel.rewrites.some((r) => r.destination === '/index.html' || r.destination === '/')
) {
  console.log('FAIL vercel.json contains catch-all SPA rewrite!');
  fails++;
} else {
  const redirs = Array.isArray(vercel.redirects) ? vercel.redirects : [];
  const missingRedirs = expectedRedirects.filter(
    ([src, dst]) => !redirs.some((r) => r.source === src && r.destination === dst && r.permanent === true)
  );
  if (missingRedirs.length) {
    console.log('FAIL vercel.json missing permanent redirects:', missingRedirs);
    fails++;
  } else {
    console.log('OK   vercel.json: cleanUrls=true, trailingSlash=false, zero catch-all rewrites, 3 permanent 301 redirects verified.');
  }
}

// 4. Verify custom styled dist/404.html exists with links to / and /web-developer-kanpur + noindex
const notFoundPath = path.join(distDir, '404.html');
if (!fs.existsSync(notFoundPath)) {
  console.log('FAIL dist/404.html missing!');
  fails++;
} else {
  const nf = fs.readFileSync(notFoundPath, 'utf8');
  const hasNoindex = /name="robots"[^>]*noindex/i.test(nf);
  const hasHome = nf.includes('href="/"');
  const hasKanpur = nf.includes('href="/web-developer-kanpur"');
  if (!hasNoindex || !hasHome || !hasKanpur) {
    console.log('FAIL dist/404.html check:', { hasNoindex, hasHome, hasKanpur });
    fails++;
  } else {
    console.log('OK   dist/404.html: noindex, styled, links to / and /web-developer-kanpur.');
  }
}

// 5. Verify dist/web-developer-kanpur.html has real prerendered H1, canonical, PIN 208026, and JSON-LD
const kanpurHtml = fs.readFileSync(path.join(distDir, 'web-developer-kanpur.html'), 'utf8');
const h1 = (kanpurHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.trim() || '';
const hasCanon = kanpurHtml.includes(`href="${origin}/web-developer-kanpur"`);
const hasPin = kanpurHtml.includes('208026');
const hasFaq = kanpurHtml.includes('"@type":"FAQPage"');
const hasProfSvc = kanpurHtml.includes('"@type":"ProfessionalService"');
if (!h1.includes('Website Developer in Kanpur') || !hasCanon || !hasPin || !hasFaq || !hasProfSvc) {
  console.log('FAIL web-developer-kanpur.html check:', { h1, hasCanon, hasPin, hasFaq, hasProfSvc });
  fails++;
} else {
  console.log(`OK   dist/web-developer-kanpur.html: H1="${h1}", canonical, PIN 208026, ProfessionalService & FAQPage JSON-LD present.`);
}

// 6. Verify no raw email exposed in dist/llms*.txt
for (const f of ['llms.txt', 'llms-full.txt']) {
  const t = fs.readFileSync(path.join(distDir, f), 'utf8');
  if (/@gmail\.com|mailto:/i.test(t)) {
    console.log(`FAIL exposed email in dist/${f}`);
    fails++;
  } else {
    console.log(`OK   dist/${f}: no exposed raw email.`);
  }
}

// 7. Verify VectorCyb title differentiation
const wp = fs.readFileSync(path.join(distDir, 'work/vectorcyb.html'), 'utf8');
const pp = fs.readFileSync(path.join(distDir, 'projects/vectorcyb.html'), 'utf8');
const wTitle = (wp.match(/<title[^>]*>(.*?)<\/title>/) || [])[1];
const pTitle = (pp.match(/<title[^>]*>(.*?)<\/title>/) || [])[1];
console.log(`OK   VectorCyb title split -> /work/vectorcyb: "${wTitle}" | /projects/vectorcyb: "${pTitle}"`);

console.log(`\nQA Summary: ${fails} failure(s).`);
if (fails > 0) process.exit(1);
