const fetchCF = require('cross-fetch');
const fetchFn = typeof fetch !== 'undefined' ? fetch : fetchCF;
const { getAppToken } = require('./_graphToken');

exports.handler = async (event) => {
if (event.httpMethod === 'OPTIONS') {
return { statusCode: 200, headers: corsHeaders(), body: '' };
}

if (event.httpMethod !== 'POST') {
return { statusCode: 405, headers: corsHeaders(), body: JSON.stringify({ error: 'method_not_allowed' }) };
}

try {
const { name, email, startISO, endISO, joinUrl } = JSON.parse(event.body || '{}');
if (!email || !startISO) {
return { statusCode: 400, headers: corsHeaders(), body: JSON.stringify({ error: 'missing_fields' }) };
}

const token = await getAppToken();
const mailbox = process.env.MEETINGS_MAILBOX;
if (!mailbox) throw new Error('MEETINGS_MAILBOX not set');

const timeZone = process.env.TIMEZONE_DEFAULT || 'Europe/London';
const humanDate = new Date(startISO).toLocaleString('en-GB', {
dateStyle: 'full',
timeStyle: 'short',
timeZone
});

const html = `
<p>Hi ${name || 'there'},</p>
<p>Your consultation with Seek Marketing Partners is booked for <strong>${humanDate}</strong>.</p>
<p>You can join via <a href='${joinUrl || '#'}'>Microsoft Teams</a>.</p>
<p>Need to change the time? Reply to this email and we’ll help you reschedule.</p>
<p>– The Seek Marketing Partners Team</p>
`;

const resp = await fetchFn(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(mailbox)}/sendMail`, {
method: 'POST',
headers: {
Authorization: `Bearer ${token}`,
'Content-Type': 'application/json'
},
body: JSON.stringify({
message: {
subject: process.env.MEETING_CONFIRMATION_SUBJECT || 'Your Seek Marketing Partners consultation is booked',
body: { contentType: 'HTML', content: html },
toRecipients: [{ emailAddress: { address: email, name } }]
},
saveToSentItems: true
})
});

if (!resp.ok) {
const text = await resp.text();
return { statusCode: 502, headers: corsHeaders(), body: JSON.stringify({ error: 'graph_error', details: text }) };
}

return { statusCode: 200, headers: corsHeaders(), body: JSON.stringify({ status: 'ok' }) };
} catch (err) {
return { statusCode: 500, headers: corsHeaders(), body: JSON.stringify({ error: 'server_error', message: err.message }) };
}
};

function corsHeaders() {
return {
'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGINS || '*',
'Access-Control-Allow-Methods': 'POST,OPTIONS',
'Access-Control-Allow-Headers': 'Content-Type'
};
}
