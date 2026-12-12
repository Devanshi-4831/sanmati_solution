const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchSiteData() {
  const res = await fetch(`${API_BASE}/site-data`);
  if (!res.ok) {
    throw new Error(`Failed to fetch site data (${res.status})`);
  }
  return res.json();
}

export async function submitInquiry(payload) {
  const res = await fetch(`${API_BASE}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Failed to submit inquiry');
  }
  return data;
}
