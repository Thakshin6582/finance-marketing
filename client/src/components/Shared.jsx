import React from 'react';
import { currency, labelDate } from '../api.js';

export function Heading({ title, description, children }) {
  return <div className="heading"><div><h1>{title}</h1><p>{description}</p></div>{children}</div>;
}
export function TotalCard({ label, amount }) {
  return <section className="card"><p>{label}</p><strong>{currency(amount)}</strong></section>;
}
export function LoadState({ data, error, refresh }) {
  if (error) return <div className="load-error" role="alert">{error} <button className="secondary" onClick={refresh}>Retry</button></div>;
  if (!data) return <div className="empty">Loading…</div>;
  return null;
}
export function TransactionList({ rows }) {
  if (!rows.length) return <div className="empty">No transactions yet</div>;
  return rows.map(x => <div className="row" key={x.id}><div><strong>{x.description}</strong><small>{labelDate(x.date)} · {x.type}</small></div><strong className={x.type === 'Income' ? 'positive' : 'negative'}>{x.type === 'Income' ? '+' : '−'}{currency(x.amount)}</strong></div>);
}
export function InvoiceTable({ rows, paymentMode = false, onPaid, busy }) {
  return <div className="table-wrap"><table><thead><tr><th>Invoice No.</th><th>Customer</th><th>Amount</th><th>Status</th>{paymentMode && <th>Action</th>}</tr></thead><tbody>
    {rows.map(x => <tr key={x.id}><td>{'INV-' + String(x.id).padStart(3,'0')}</td><td>{x.customer}</td><td>{currency(x.amount)}</td><td><span className={'status ' + (x.status === 'Paid' ? 'paid' : '')}>{x.status}</span></td>{paymentMode && <td>{x.status === 'Pending' ? <button className="button-small" disabled={busy} onClick={() => onPaid(x.id)}>Mark Paid</button> : '—'}</td>}</tr>)}
    {!rows.length && <tr><td colSpan={paymentMode ? 5 : 4} className="muted">No invoices yet</td></tr>}
  </tbody></table></div>;
}
