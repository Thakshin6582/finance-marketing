import React, { useState } from 'react';
import { usePageData, currency } from '../api.js';
import { Heading, TotalCard, TransactionList, LoadState } from './Shared.jsx';
import TransactionModal from './TransactionModal.jsx';
export default function Dashboard() {
  const page = usePageData('/dashboard');
  const { data, refresh } = page;
  const [open, setOpen] = useState(false);
  return <>
    <Heading title="Dashboard" description="Financial overview"><button className="primary" onClick={() => setOpen(true)}>＋ Add New</button></Heading>
    <LoadState {...page} />
    {data && <>
      <section className="balance"><div className="muted">Net Balance</div><strong>{currency(data.netBalance)}</strong><div className="muted">Recorded income minus expenses</div></section>
      <div className="summary-grid"><TotalCard label="↙ Total Income" amount={data.totalIncome} /><TotalCard label="↗ Total Expenses" amount={data.totalExpenses} /></div>
      <h2>Recent Transactions</h2><TransactionList rows={data.transactions} />
    </>}
    {open && <TransactionModal initialType="Expense" onClose={() => setOpen(false)} onSaved={refresh} />}
  </>;
}
