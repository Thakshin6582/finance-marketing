import React, { useState } from 'react';
import { usePageData, api } from '../api.js';
import { Heading, TotalCard, InvoiceTable, LoadState } from './Shared.jsx';
export default function Payments() {
  const page = usePageData('/payments');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function markPaid(id) {
    setBusy(true); setError('');
    try { await api('/invoices/' + id + '/paid', { method:'PATCH' }); page.refresh(); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <>
    <Heading title="Payments" description="Track paid and pending amounts" />
    <LoadState {...page} />{error && <div className="load-error" role="alert">{error}</div>}
    {page.data && <><div className="summary-grid"><TotalCard label="Paid Amount" amount={page.data.paid} /><TotalCard label="Pending Amount" amount={page.data.pending} /></div><InvoiceTable rows={page.data.invoices} paymentMode onPaid={markPaid} busy={busy} /></>}
  </>;
}
