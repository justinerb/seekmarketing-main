const fetchCF = require('cross-fetch');
const fetchFn = typeof fetch !== 'undefined' ? fetch : fetchCF;
const { getAppToken } = require('./_graphToken');

const WEEKDAY_INDEX = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
const WEEKDAY_LABEL = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

exports.handler = async (event) => {
if (event.httpMethod === 'OPTIONS') {
return { statusCode: 200, headers: corsHeaders(), body: '' };
}

if (event.httpMethod !== 'POST') {
return { statusCode: 405, headers: corsHeaders(), body: JSON.stringify({ error: 'method_not_allowed' }) };
}

try {
const mailbox = process.env.MEETINGS_MAILBOX;
if (!mailbox) throw new Error('MEETINGS_MAILBOX not set');

const body = JSON.parse(event.body || '{}');
const timeZone = body.timeZone || process.env.TIMEZONE_DEFAULT || 'Europe/London';
const durationMinutes = toNumber(body.durationMinutes, process.env.MEETING_DURATION_MINUTES, 30);
const lookAheadDays = toNumber(body.lookAheadDays, process.env.MEETING_LOOKAHEAD_DAYS, 14);
const bufferMinutes = toNumber(body.bufferMinutes, process.env.MEETING_BUFFER_MINUTES, 60);
const maxSlots = toNumber(body.maxSlots, process.env.MEETING_MAX_SLOTS, 24);
const workDays = parseWorkDays(process.env.MEETINGS_WORK_DAYS || '1,2,3,4,5');
const dayStart = toMinutes(process.env.MEETINGS_DAY_START || '09:30', 9 * 60);
const dayEnd = toMinutes(process.env.MEETINGS_DAY_END || '17:00', 17 * 60);

const intervalMs = durationMinutes * 60000;
const earliest = new Date(Date.now() + bufferMinutes * 60000);
const windowStart = roundUp(earliest, intervalMs);
const windowEnd = new Date(windowStart.getTime() + lookAheadDays * 24 * 60 * 60 * 1000);

const token = await getAppToken();
const payload = {
schedules: [mailbox],
startTime: {
dateTime: formatInTimeZone(windowStart, timeZone),
timeZone
},
endTime: {
dateTime: formatInTimeZone(windowEnd, timeZone),
timeZone
},
availabilityViewInterval: durationMinutes
};

const resp = await fetchFn(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(mailbox)}/calendar/getSchedule`, {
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
const info = Array.isArray(json.value) && json.value.length > 0 ? json.value[0] : null;
if (!info) {
return { statusCode: 200, headers: corsHeaders(), body: JSON.stringify({ slots: [] }) };
}

const availabilityView = info.availabilityView || '';
const baseDate = zonedTimeToUtc(payload.startTime.dateTime, timeZone);
const slots = [];

const FREE_MARKERS = new Set(['0', 'F', 'f']);

for (let i = 0; i < availabilityView.length; i++) {
if (slots.length >= maxSlots) break;
const marker = availabilityView[i];
if (!FREE_MARKERS.has(marker)) continue;

const slotStart = new Date(baseDate.getTime() + i * intervalMs);
if (slotStart.getTime() < earliest.getTime()) continue;

const slotInfo = getZonedInfo(slotStart, timeZone);
if (!workDays.has(slotInfo.weekday)) continue;

const slotStartMinutes = slotInfo.hour * 60 + slotInfo.minute;
const slotEndMinutes = slotStartMinutes + durationMinutes;
if (slotStartMinutes < dayStart) continue;
if (slotEndMinutes > dayEnd) continue;

slots.push({
startISO: slotStart.toISOString(),
endISO: new Date(slotStart.getTime() + intervalMs).toISOString(),
label: `${WEEKDAY_LABEL[slotInfo.weekday]} ${slotInfo.day}/${slotInfo.month} • ${formatTime(slotInfo.hour, slotInfo.minute)}`,
timeZone
});
}

return { statusCode: 200, headers: corsHeaders(), body: JSON.stringify({ slots }) };
} catch (err) {
return { statusCode: 500, headers: corsHeaders(), body: JSON.stringify({ error: 'server_error', message: err.message }) };
}
};


function formatTime(hour, minute) {
const h = hour % 24;
const suffix = h >= 12 ? 'pm' : 'am';
const displayHour = ((h + 11) % 12) + 1;
return `${displayHour}:${minute.toString().padStart(2, '0')} ${suffix}`;
}

function roundUp(date, intervalMs) {
return new Date(Math.ceil(date.getTime() / intervalMs) * intervalMs);
}

function formatInTimeZone(date, timeZone) {
const fmt = new Intl.DateTimeFormat('en-CA', {
timeZone,
year: 'numeric',
month: '2-digit',
day: '2-digit',
hour: '2-digit',
minute: '2-digit',
second: '2-digit',
hour12: false
});
const parts = Object.fromEntries(fmt.formatToParts(date).filter((p) => p.type !== 'literal').map((p) => [p.type, p.value]));
return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`;
}

function parseWorkDays(value) {
return new Set(
String(value || '')
.split(',')
.map((d) => Number(d.trim()))
.filter((n) => !Number.isNaN(n))
);
}

function toNumber(...values) {
for (const v of values) {
if (v === undefined || v === null || v === '') continue;
const num = Number(v);
if (!Number.isNaN(num)) return num;
}
return Number(values[values.length - 1]) || 0;
}

function toMinutes(value, fallback) {
if (value === undefined || value === null) return fallback;
if (typeof value === 'number' && !Number.isNaN(value)) return Math.round(value * 60);
const str = String(value);
if (str.includes(':')) {
const [h, m] = str.split(':').map((part) => Number(part));
if (!Number.isNaN(h) && !Number.isNaN(m)) return h * 60 + m;
}
const parsed = Number(str);
if (!Number.isNaN(parsed)) return Math.round(parsed * 60);
return fallback;
}

function parseLocalDate(local) {
const [datePart, timePart = '00:00:00'] = local.split('T');
const [year, month, day] = datePart.split('-').map((n) => Number(n));
const [hour, minute, second = '00'] = timePart.split(':');
return { year, month, day, hour: Number(hour), minute: Number(minute), second: Number(second) };
}

function getOffset(date, timeZone) {
const fmt = new Intl.DateTimeFormat('en-US', {
timeZone,
year: 'numeric',
month: '2-digit',
day: '2-digit',
hour: '2-digit',
minute: '2-digit',
second: '2-digit',
hour12: false
});
const parts = Object.fromEntries(fmt.formatToParts(date).filter((p) => p.type !== 'literal').map((p) => [p.type, p.value]));
const asUTC = Date.UTC(parts.year, Number(parts.month) - 1, parts.day, parts.hour, parts.minute, parts.second);
return (asUTC - date.getTime()) / 60000;
}

function zonedTimeToUtc(local, timeZone) {
const parts = parseLocalDate(local);
const ms = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
const guess = new Date(ms);
const offset = getOffset(guess, timeZone);
return new Date(ms - offset * 60000);
}

function getZonedInfo(date, timeZone) {
const fmt = new Intl.DateTimeFormat('en-US', {
timeZone,
year: 'numeric',
month: '2-digit',
day: '2-digit',
hour: '2-digit',
minute: '2-digit',
hour12: false,
weekday: 'short'
});
const parts = fmt.formatToParts(date).filter((p) => p.type !== 'literal');
const obj = {};
parts.forEach((p) => { obj[p.type] = p.value; });
const weekdayKey = (obj.weekday || '').slice(0, 3).toLowerCase();
return {
year: Number(obj.year),
month: obj.month,
day: obj.day,
hour: Number(obj.hour),
minute: Number(obj.minute),
weekday: WEEKDAY_INDEX[weekdayKey] ?? 0
};
}

function corsHeaders() {
return {
'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGINS || '*',
'Access-Control-Allow-Methods': 'POST,OPTIONS',
'Access-Control-Allow-Headers': 'Content-Type'
};
}
