import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const siteUrl = (process.env.VITE_SITE_URL || 'https://kavyagrawal.vercel.app').replace(/\/+$/, '');
let errors = 0;
let filesChecked = 0;
let blocksChecked = 0;

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const files = walkHtml(distDir).sort();

for (const file of files) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html' || rel.startsWith('google')) continue;
  filesChecked++;
  const html = fs.readFileSync(file, 'utf8');

  if (/kavyagrawal\.netlify\.app|kavyagrawal\.dev/i.test(html)) {
    console.log(`FAIL [${rel}] contains legacy domain`);
    errors++;
  }
  if (/@gmail\.com|mailto:/i.test(html)) {
    console.log(`FAIL [${rel}] contains exposed email or mailto:`);
    errors++;
  }

  const regex = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  let blockIdx = 0;
  const pageIds = new Map();

  while ((m = regex.exec(html)) !== null) {
    blockIdx++;
    blocksChecked++;
    let data;
    try {
      data = JSON.parse(m[1].trim());
    } catch (err) {
      console.log(`FAIL [${rel}] block #${blockIdx} invalid JSON: ${err.message}`);
      errors++;
      continue;
    }

    const nodes = Array.isArray(data['@graph']) ? data['@graph'] : [data];

    const dateFields = new Set(['dateCreated', 'dateModified', 'datePublished', 'uploadDate']);
    const isoDateTimeRe = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

    const checkRecursive = (obj, loc) => {
      if (!obj || typeof obj !== 'object') return;
      if (Array.isArray(obj)) {
        obj.forEach((v, i) => checkRecursive(v, `${loc}[${i}]`));
        return;
      }
      if ('addressCountry' in obj && obj.addressCountry !== 'IN') {
        console.log(`FAIL [${rel}] ${loc}.addressCountry = ${JSON.stringify(obj.addressCountry)} (expected "IN")`);
        errors++;
      }
      for (const [k, v] of Object.entries(obj)) {
        if (dateFields.has(k) && (typeof v !== 'string' || !isoDateTimeRe.test(v))) {
          console.log(`FAIL [${rel}] ${loc}.${k} = ${JSON.stringify(v)} (expected full ISO 8601 datetime with timezone)`);
          errors++;
        }
        checkRecursive(v, `${loc}.${k}`);
      }
    };

    for (const node of nodes) {
      if (node['@id'] && node['@type']) {
        if (pageIds.has(node['@id'])) {
          console.log(`FAIL [${rel}] duplicate @id definition: ${node['@id']}`);
          errors++;
        }
        pageIds.set(node['@id'], node['@type']);
      }

      checkRecursive(node, node['@type'] || 'node');

      const itemList =
        node['@type'] === 'ItemList'
          ? node
          : node.mainEntity && node.mainEntity['@type'] === 'ItemList'
            ? node.mainEntity
            : null;

      if (itemList) {
        const items = itemList.itemListElement || [];
        const positions = new Set();
        const urls = new Set();
        const ids = new Set();
        const names = new Set();
        for (let i = 0; i < items.length; i++) {
          const li = items[i];
          if (li.position !== i + 1 || positions.has(li.position)) {
            console.log(`FAIL [${rel}] ItemList non-sequential/duplicate position: ${li.position}`);
            errors++;
          }
          positions.add(li.position);
          if (!li.url || !/^https:\/\//.test(li.url) || urls.has(li.url)) {
            console.log(`FAIL [${rel}] ItemList invalid/duplicate url: ${li.url}`);
            errors++;
          }
          urls.add(li.url);
          if (li['@id']) {
            if (ids.has(li['@id'])) {
              console.log(`FAIL [${rel}] ItemList duplicate @id: ${li['@id']}`);
              errors++;
            }
            ids.add(li['@id']);
          }
          if (!li.name || names.has(li.name)) {
            console.log(`FAIL [${rel}] ItemList missing/duplicate name: ${li.name}`);
            errors++;
          }
          names.add(li.name);
        }
        console.log(`OK   [${rel}] ItemList (${itemList['@id']}): ${items.length} unique items, positions 1..${items.length}`);
      }

      if (node['@type'] === 'Organization') {
        const req = ['url', 'logo', 'image', 'description', 'address', 'telephone', 'contactPoint', 'sameAs'];
        const missing = req.filter((k) => !node[k]);
        if (missing.length) {
          console.log(`FAIL [${rel}] Organization missing: ${missing.join(', ')}`);
          errors++;
        } else if (
          typeof node.logo !== 'object' ||
          node.logo['@type'] !== 'ImageObject' ||
          !node.logo.url ||
          !node.logo.width ||
          !node.logo.height
        ) {
          console.log(`FAIL [${rel}] Organization.logo is not a complete ImageObject: ${JSON.stringify(node.logo)}`);
          errors++;
        } else {
          console.log(`OK   [${rel}] Organization (${node['@id']}): complete + ImageObject logo + sameAs(${node.sameAs.length})`);
        }
      }

      if (node['@type'] === 'ProfilePage') {
        const me = node.mainEntity;
        if (!me || me['@id'] !== `${siteUrl}/#person`) {
          console.log(`FAIL [${rel}] ProfilePage.mainEntity = ${JSON.stringify(me)}`);
          errors++;
        } else {
          console.log(`OK   [${rel}] ProfilePage.mainEntity -> ${me['@id']}`);
        }
      }
    }
  }
}

const distLogo = path.join(distDir, 'logo.png');
if (!fs.existsSync(distLogo)) {
  console.log('FAIL dist/logo.png missing!');
  errors++;
} else {
  console.log(`OK   [dist/logo.png] present (${(fs.statSync(distLogo).size / 1024).toFixed(1)} KB)`);
}

console.log(`\nSummary: ${filesChecked} HTML routes checked, ${blocksChecked} JSON-LD blocks parsed, ${errors} error(s).`);
if (errors > 0) process.exit(1);
