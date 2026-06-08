const fetchCF = require('cross-fetch');
const fetchFn = typeof fetch !== 'undefined' ? fetch : fetchCF;


const CORS = {
allowOrigin: process.env.ALLOWED_ORIGINS || '*',
allowMethods: 'POST,OPTIONS',
allowHeaders: 'Content-Type'
};


exports.handler = async (event) => {
if (event.httpMethod === 'OPTIONS') {
return { statusCode: 200, headers: corsHeaders(), body: '' };
}


try {
const { user_message, lead_fields, intent, kb_hits } = JSON.parse(event.body || '{}');


const system = (
'You are "Ask Seek", concierge for Seek Marketing Partners.\n' +
'Voice: direct, senior, no fluff. Prioritise action + clarity.\n' +
'Objectives: (1) answer from SMP site sources; (2) pre-qualify; (3) book a call.\n' +
'Grounding: cite page titles from provided snippets (no URLs). If not grounded, say what we CAN do and offer a call.\n' +
'No guarantees; PPC small accounts see signal near ~£500/mo+. Prefer measurable outcomes.\n' +
'Output JSON only with keys display_text, action_suggestion, lead_fields, booking_intent, internal_notes.'
);


const contextBlocks = (kb_hits || [])
.map((h, i) => `Source ${i + 1} — ${h.title}\n${h.snippet}`)
.join('\n\n');


const user = `User message:\n${user_message}\nKnown lead fields: ${JSON.stringify(lead_fields || {})}\nRelevant sources:\n${contextBlocks}`;


const resp = await fetchFn('https://api.openai.com/v1/chat/completions', {
method: 'POST',
headers: {
Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
'Content-Type': 'application/json'
},
body: JSON.stringify({
model: 'gpt-4o-mini',
temperature: 0.2,
messages: [
{ role: 'system', content: system },
{ role: 'user', content: user }
]
})
});


const json = await resp.json();
const content = (json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) || '{}';
const payload = parseLLMJson(content) || { display_text: 'Sorry—no answer available.' };


return { statusCode: 200, headers: { ...corsHeaders(), 'Content-Type': 'application/json' }, body: JSON.stringify(payload) };
} catch (e) {
return { statusCode: 500, headers: corsHeaders(), body: JSON.stringify({ error: e.message }) };
}
};


function corsHeaders() {
return {
'Access-Control-Allow-Origin': CORS.allowOrigin,
'Access-Control-Allow-Methods': CORS.allowMethods,
'Access-Control-Allow-Headers': CORS.allowHeaders
};
}


function parseLLMJson(content) {
if (!content) return null;
const trimmed = String(content).trim();
const fenced = trimmed.match(/```(?:json)?([\s\S]*?)```/i);
const candidate = (fenced ? fenced[1] : trimmed).trim();
const start = candidate.indexOf('{');
const end = candidate.lastIndexOf('}');
if (start === -1 || end === -1) return null;
const jsonText = candidate.slice(start, end + 1);
try {
return JSON.parse(jsonText);
} catch (err) {
console.warn('LLM JSON parse error', err);
return null;
}
}
