import React, { useState } from 'react';
import { api } from '../api.js';
export default function InvoiceModal({ onClose, onSaved }) {
  const [customer, setCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError('');
    try { await api('/invoices', { method:'POST', body:JSON.stringify({ customer, amount }) }); onSaved(); onClose(); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="invoiceTitle"><form className="modal" onSubmit={submit}>
    <div className="modal-head"><h3 id="invoiceTitle">Create Invoice</h3><button type="button" className="close" onClick={onClose} disabled={busy} aria-label="Close">×</button></div>
    <label className="field" htmlFor="customer">Customer Name *</label><input autoFocus id="customer" required maxLength={100} value={customer} onChange={e => setCustomer(e.target.value)} />
    <label className="field" htmlFor="invoiceAmount">Amount (₹) *</label><input id="invoiceAmount" type="number" min="0.01" max="9999999999.99" step="0.01" required value={amount} onChange={e => setAmount(e.target.value)} />
    <div className="error" aria-live="polite">{error}</div><div className="actions"><button className="primary" type="submit" disabled={busy}>Create Invoice</button><button className="secondary" type="button" onClick={onClose} disabled={busy}>Cancel</button></div>
  </form></div>;
}
