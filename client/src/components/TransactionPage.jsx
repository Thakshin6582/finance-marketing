import React, { useState } from 'react';
import { usePageData } from '../api.js';
import { Heading, TotalCard, TransactionList, LoadState } from './Shared.jsx';
import TransactionModal from './TransactionModal.jsx';
export default function TransactionPage({ kind }) {
  const income = kind === 'Income';
  const title = income ? 'Income' : 'Expenses';
  const page = usePageData(income ? '/income' : '/expenses');
  const [open, setOpen] = useState(false);
  return <>
    <Heading title={title} description={income ? 'Record and track money received' : 'Track business spending'}><button className="primary" onClick={() => setOpen(true)}>＋ Add {kind}</button></Heading>
    <LoadState {...page} />
    {page.data && <><TotalCard label={'Total ' + title} amount={page.data.total} /><h2>{kind} Transactions</h2><TransactionList rows={page.data.transactions} /></>}
    {open && <TransactionModal initialType={kind} onClose={() => setOpen(false)} onSaved={page.refresh} />}
  </>;
}
