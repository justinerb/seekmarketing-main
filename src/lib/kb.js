import lunr from 'lunr';

let _kbIndex = null;
let _kbDocs = [];


export async function initKB() {
if (_kbIndex) return;
const res = await fetch('/kb-index.json', { cache: 'no-store' });
const data = await res.json();
_kbDocs = data.docs || [];
_kbIndex = lunr(function () {
this.ref('source_id');
this.field('title');
this.field('text');
_kbDocs.forEach((d) => this.add(d));
});
}


export async function search_kb(query, top_k = 5) {
await initKB();
if (!_kbIndex) return [];
try {
const hits = _kbIndex.search(query).slice(0, top_k);
return hits.map((h) => {
const doc = _kbDocs.find((d) => d.source_id === h.ref) || {};
return {
title: doc.title,
snippet: (doc.text || '').slice(0, 300) + '…',
source_id: doc.source_id,
score: h.score
};
});
} catch (_) {
// Fallback: naive search if Lunr query syntax errors
const q = String(query || '').toLowerCase();
return _kbDocs
.filter((d) => (d.title || '').toLowerCase().includes(q) || (d.text || '').toLowerCase().includes(q))
.slice(0, top_k)
.map((d) => ({ title: d.title, snippet: (d.text || '').slice(0, 300) + '…', source_id: d.source_id, score: 0 }));
}
}