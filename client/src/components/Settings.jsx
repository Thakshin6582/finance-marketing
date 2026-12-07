import React, { useState } from 'react';
import { api, usePageData } from '../api.js';
import { Heading, LoadState } from './Shared.jsx';

export default function Settings() {
  const page = usePageData('/settings');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function addCategory(event) {
    event.preventDefault();
    if (!category.trim() || busy) return;
    setBusy(true);
    setError('');
    try {
      await api('/categories', {
        method: 'POST',
        body: JSON.stringify({ name: category.trim() })
      });
      setCategory('');
      page.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return <>
    <Heading title="Settings" description="Categories and financial configuration" />
    <LoadState {...page} />
    {page.data && <div className="settings-group">
      <h2>Expense Categories</h2>
      {page.data.categories.map(item => <div className="row" key={item.id}>{item.name}</div>)}
      <form className="category-form" onSubmit={addCategory}>
        <input aria-label="New category" name="category" maxLength={60} placeholder="New category" required value={category} onChange={e => setCategory(e.target.value)} />
        <button className="primary" disabled={busy}>{busy ? 'Adding…' : 'Add'}</button>
      </form>
      {error && <div className="error" role="alert">{error}</div>}
      <h2>Financial Configuration</h2>
      <div className="card">Currency: {page.data.currency} (₹)</div>
    </div>}
  </>;
}
