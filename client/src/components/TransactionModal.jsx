import React, { useState } from 'react';
import { api } from '../api.js';

export default function TransactionModal({ initialType, onClose, onSaved }) {
  const [type, setType] = useState(initialType);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      await api('/transactions', { method:'POST', body:JSON.stringify({ description, amount, type }) });
      onSaved(); onClose();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="transactionTitle"><form className="modal" onSubmit={submit}>
    <div className="modal-head"><h3 id="transactionTitle">Add Transaction</h3><button type="button" className="close" onClick={onClose} disabled={busy} aria-label="Close">×</button></div>
    <label className="field" htmlFor="description">Description *</label><input autoFocus id="description" maxLength={120} placeholder="Description" required value={description} onChange={e => setDescription(e.target.value)} />
    <label className="field" htmlFor="amount">Amount (₹) *</label><input id="amount" type="number" min="0.01" max="9999999999.99" step="0.01" placeholder="Amount" required value={amount} onChange={e => setAmount(e.target.value)} />
    <div className="radio-row">{['Income','Expense'].map(value => <label key={value}><input type="radio" name="type" value={value} checked={type === value} onChange={() => setType(value)} /> {value}</label>)}</div>
    <div className="error" aria-live="polite">{error}</div><div className="actions"><button type="submit" className="primary" disabled={busy}>Save Transaction</button><button type="button" className="secondary" onClick={onClose} disabled={busy}>Cancel</button></div>
  </form></div>;
}
