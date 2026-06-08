const fs = require('fs');
const path = require('path');
const fetchCF = require('cross-fetch');
const fetchFn = typeof global.fetch === 'function' ? global.fetch : fetchCF;

const WP_BASE = process.env.WP_BASE || 'https://www.seeksocial.uk'; // <-- set yours
const OUT = path.join(process.cwd(), 'static', 'kb-index.json');
const DEBUG = process.argv.includes('--debug');

const includeRe = process.env.KB_INCLUDE ? new RegExp(process.env.KB_INCLUDE, 'i') : null;
const excludeRe = process.env.KB_EXCLUDE ? new RegExp(process.env.KB_EXCLUDE, 'i') : null;

function strip(html = '') {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sectionize(text, size = 900) {
  const chunks = []; let i = 0;
  while (i < text.length) { chunks.push(text.slice(i, i + size)); i += size; }
  return chunks;
}

async function fetchPaged(endpoint, maxPages = 10) {
  const all = [];
  for (let page = 1; page <= maxPages; page++) {
    const url = `${WP_BASE}${endpoint}${endpoint.includes('?') ? '&' : '?'}page=${page}`;
    const res = await fetchFn(url);
    if (!res.ok) { if (DEBUG) console.error('Fetch failed', url, res.status); break; }
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) break;
    all.push(...data);
    if (data.length < 100) break; // likely last page
  }
  return all;
}

async function run() {
  const results = [];
  const pages = await fetchPaged('/wp-json/wp/v2/pages?per_page=100&_fields=title,content,slug,date');
  const posts = await fetchPaged('/wp-json/wp/v2/posts?per_page=100&_fields=title,content,slug,date');
  const items = [...pages, ...posts];

  if (DEBUG) console.log(`Fetched pages=${pages.length} posts=${posts.length}`);

  for (const item of items) {
    const title = (item?.title?.rendered || item?.title || '').trim();
    const text = strip(item?.content?.rendered || item?.content || '');
    if (!title || !text) continue;
    if (includeRe && !includeRe.test(title)) continue;
    if (excludeRe && excludeRe.test(title)) continue;

    sectionize(text).forEach((txt, idx) => {
      results.push({
        title,
        section: idx + 1,
        text: txt,
        source_id: `${title.replace(/\s+/g, '_').toLowerCase()}#${idx + 1}`
      });
    });
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ updated_at: new Date().toISOString(), docs: results }, null, 2));
  console.log(`KB index written → ${OUT}`);
  console.log(`Documents: ${results.length}`);
  if (DEBUG && results[0]) console.log('Sample:', { title: results[0].title, snippet: results[0].text.slice(0, 120) + '…' });
}

run().catch((err) => {
  console.error('KB build error:', err);
  try {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify({ updated_at: new Date().toISOString(), docs: [] }, null, 2));
  } catch {}
  process.exit(1);
});