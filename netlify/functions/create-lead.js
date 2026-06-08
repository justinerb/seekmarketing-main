const fetchCF2 = require('cross-fetch');
const fetch2 = typeof fetch !== 'undefined' ? fetch : fetchCF2;


exports.handler = async (event) => {
if (event.httpMethod === 'OPTIONS') {
return { statusCode: 200, headers: corsHeaders(), body: '' };
}
try {
const payload = JSON.parse(event.body || '{}');
const url = process.env.CRM_WEBHOOK_URL;
if (!url) throw new Error('CRM_WEBHOOK_URL not set');


const res = await fetch2(url, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(payload)
});
if (!res.ok) throw new Error('CRM webhook failed');


return { statusCode: 200, headers: corsHeaders(), body: JSON.stringify({ ok: true, lead_id: Date.now().toString() }) };
} catch (e) {
return { statusCode: 500, headers: corsHeaders(), body: JSON.stringify({ error: e.message }) };
}
};