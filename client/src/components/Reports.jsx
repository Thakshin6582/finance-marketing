import React from 'react';
import { usePageData, currency } from '../api.js';
import { Heading, LoadState } from './Shared.jsx';
export default function Reports() {
  const page = usePageData('/reports');
  return <>
    <Heading title="Reports" description="Income and expense summaries" />
    <LoadState {...page} />
    {page.data && <section className="card"><div className="report-line"><span>Total Income</span><strong>{currency(page.data.totalIncome)}</strong></div><div className="report-line"><span>Total Expenses</span><strong>{currency(page.data.totalExpenses)}</strong></div></section>}
  </>;
}
