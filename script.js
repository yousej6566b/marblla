// Shared client-side utilities for Verification System

// Generic fetch with error handling
async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

// Format Discord snowflake to readable date
function snowflakeToDate(id) {
  const ms = (BigInt(id) >> 22n) + 1420070400000n;
  return new Date(Number(ms));
}

// Format date in Arabic
function formatDateAr(date) {
  return new Date(date).toLocaleDateString('ar-KW', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}
