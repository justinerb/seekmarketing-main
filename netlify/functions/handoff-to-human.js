const fetchCF3 = require('cross-fetch');
const fetch3 = typeof fetch !== 'undefined' ? fetch : fetchCF3;


exports.handler = async (event) => {
if (event.httpMethod === 'OPTIONS') {
return { statusCode: 200, headers: corsHeaders(), body: '' };
}
try {
const body = JSON.parse(event.body || '{}');
const HELP_URL = process.env.HELP_URL || '';
if (!HELP_URL) {
// no-op in dev
return { statusCode: 200, headers: corsHeaders(), body: JSON.stringify({ ticket_id: 'DEV-LOCAL' }) };
}
await fetch3(HELP_URL, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(body)
});
return { statusCode: 200, headers: corsHeaders(), body: JSON.stringify({ ticket_id: Date.now().toString() }) };
} catch (e) {
return { statusCode: 500, headers: corsHeaders(), body: JSON.stringify({ error: e.message }) };
}
};