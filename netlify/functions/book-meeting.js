const fetchCF = require('cross-fetch');
const fetchFn = typeof fetch !== 'undefined' ? fetch : fetchCF;
const { getAppToken } = require('./_graphToken');

const DEFAULT_SUBJECT = process.env.MEETING_SUBJECT || 'Seek Marketing Partners consultation';
const DEFAULT_DESCRIPTION = process.env.MEETING_DESCRIPTION || '30-min marketing consultation with Seek Marketing Partners.';

exports.handler = async (event) => {
if (event.httpMethod === 'OPTIONS') {
return { statusCode: 200, headers: corsHeaders(), body: '' };
}

if (event.httpMethod !== 'POST') {
return { statusCode: 405, headers: corsHeaders(), body: JSON.stringify({ error: 'method_not_allowed' }) };
}

try {
const mailbox = process.env.MEETINGS_MAILBOX;
console.log('mailbox', mailbox);
if (!mailbox) {
    console.log('MEETINGS_MAILBOX not set');
throw new Error('MEETINGS_MAILBOX not set');
}

const {
name,
email,
company,
notes,
startISO,
endISO,
subject = DEFAULT_SUBJECT,
description = DEFAULT_DESCRIPTION
} = JSON.parse(event.body || '{}');

if (!name || !email || !startISO || !endISO) {
return { statusCode: 400, headers: corsHeaders(), body: JSON.stringify({ error: 'missing_fields' }) };
}

const token = await getAppToken();
const durationMs = new Date(endISO).getTime() - new Date(startISO).getTime();

const payload = {
subject,
body: {
contentType: 'HTML',
content: `<p>${description}</p><p><strong>Lead name:</strong> ${name}<br/><strong>Email:</strong> ${email}${company ? `<br/><strong>Company:</strong> ${company}` : ''}${notes ? `<br/><strong>Notes:</strong> ${notes}` : ''}</p>`
},
start: { dateTime: startISO, timeZone: 'UTC' },
end: { dateTime: endISO, timeZone: 'UTC' },
attendees: [
{
emailAddress: { address: email, name },
type: 'required'
}
],
allowNewTimeProposals: true,
transactionId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
isOnlineMeeting: true,
onlineMeetingProvider: 'teamsForBusiness',
location: { displayName: 'Microsoft Teams Meeting' },
reminderMinutesBeforeStart: process.env.MEETING_REMINDER_MINUTES ? Number(process.env.MEETING_REMINDER_MINUTES) : 15,
hideAttendees: true,
importance: 'normal',
sensitivity: 'normal'
};

const resp = await fetchFn(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(mailbox)}/events`, {
method: 'POST',
headers: {
Authorization: `Bearer ${token}`,
'Content-Type': 'application/json'
},
body: JSON.stringify(payload)
});

if (!resp.ok) {
const text = await resp.text();
return { statusCode: 502, headers: corsHeaders(), body: JSON.stringify({ error: 'graph_error', details: text }) };
}

const json = await resp.json();
const joinUrl = json.onlineMeeting && json.onlineMeeting.joinUrl ? json.onlineMeeting.joinUrl : null;
return {
statusCode: 200,
headers: corsHeaders(),
body: JSON.stringify({
status: 'booked',
eventId: json.id,
joinUrl,
startISO,
endISO,
durationMs,
organizer: mailbox
})
};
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
