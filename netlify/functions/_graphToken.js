const fetchCF = require('cross-fetch');
const fetchFn = typeof fetch !== 'undefined' ? fetch : fetchCF;

let cachedToken = null;
let cachedExpiry = 0;

async function getAppToken() {
  const tenant = process.env.GRAPH_TENANT_ID;
  const clientId = process.env.GRAPH_CLIENT_ID;
  const clientSecret = process.env.GRAPH_CLIENT_SECRET;

  if (!tenant || !clientId || !clientSecret) {
    throw new Error('GRAPH_TENANT_ID/CLIENT_ID/CLIENT_SECRET must be set');
  }

  const now = Date.now();
  if (cachedToken && cachedExpiry - 30000 > now) {
    return cachedToken;
  }

  const params = new URLSearchParams();
  params.set('client_id', clientId);
  params.set('client_secret', clientSecret);
  params.set('scope', 'https://graph.microsoft.com/.default');
  params.set('grant_type', 'client_credentials');

  const resp = await fetchFn(`https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`graph_token_error: ${text}`);
  }

  const json = await resp.json();
  cachedToken = json.access_token;
  cachedExpiry = now + ((json.expires_in || 3600) * 1000);
  return cachedToken;
}

module.exports = { getAppToken };
