// REACT_APP_API_URL is the full address of the request form endpoint; the others sit beside it.
const SEND_URL =
  process.env.REACT_APP_API_URL || 'https://electra-mate-production.up.railway.app/api/request/send';
const BASE = SEND_URL.replace(/\/api\/request\/send\/?$/, '');

async function call(url, { body, auth } = {}) {
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...(auth && { Authorization: auth }),
    },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) {
    const error = new Error(`Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response;
}

const json = async (url, options) => (await call(url, options)).json();

export async function sendRequest(form) {
  const response = await call(SEND_URL, { body: form });
  // An older backend replies with plain text: the request was sent, but has no tracking number.
  return response.json().catch(() => ({}));
}

export const trackRepair = (trackingNumber, phone) =>
  json(`${BASE}/api/request/track`, { body: { trackingNumber, phone } });

export const listRepairs = (auth, { status, search, page }) => {
  const query = new URLSearchParams({ search, page });
  if (status) query.set('status', status);
  return json(`${BASE}/api/admin/requests?${query}`, { auth });
};

export const updateRepair = (auth, id, status, note) =>
  json(`${BASE}/api/admin/requests/${id}/status`, { auth, body: { status, note } });
