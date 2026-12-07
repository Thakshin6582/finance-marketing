import { useEffect, useState } from 'react';

export async function api(path, options = {}) {
  const response = await fetch('/api' + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result === null) {
    throw new Error(result?.message || 'Unable to load data. Check your backend connection.');
  }
  return result;
}

export function usePageData(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setError('');
    api(path, { signal: controller.signal })
      .then(value => { if (!controller.signal.aborted) setData(value); })
      .catch(err => { if (!controller.signal.aborted) setError(err.message); });
    return () => controller.abort();
  }, [path, revision]);
  return { data, error, refresh: () => setRevision(n => n + 1) };
}

export const currency = value => '₹' + Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 });
export const labelDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
