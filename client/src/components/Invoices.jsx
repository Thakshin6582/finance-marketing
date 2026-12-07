import React, { useState } from 'react';
import { usePageData } from '../api.js';
import { Heading, InvoiceTable, LoadState } from './Shared.jsx';
import InvoiceModal from './InvoiceModal.jsx';
export default function Invoices() {
  const page = usePageData('/invoices');
  const [open, setOpen] = useState(false);
  return <>
    <Heading title="Invoices" description="Create and track invoices"><button className="primary" onClick={() => setOpen(true)}>＋ Create Invoice</button></Heading>
    <LoadState {...page} />{page.data && <InvoiceTable rows={page.data} />}
    {open && <InvoiceModal onClose={() => setOpen(false)} onSaved={page.refresh} />}
  </>;
}
