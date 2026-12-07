import React from 'react';
import { NavLink, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './Dashboard.jsx';
import Income from './Income.jsx';
import Expenses from './Expenses.jsx';
import Invoices from './Invoices.jsx';
import Payments from './Payments.jsx';
import Reports from './Reports.jsx';
import Settings from './Settings.jsx';

const pages = ['Dashboard', 'Income', 'Expenses', 'Invoices', 'Payments', 'Reports', 'Settings'];

export default function App() {
  return <main className="app">
    <header className="brand"><div className="brand-icon">▣</div><div><strong>Finance Marketing</strong><div className="subtitle">Business Finance Manager</div></div></header>
    <nav id="nav" aria-label="Finance navigation">
      {pages.map(page => <NavLink key={page} to={'/' + page.toLowerCase()} end>{page}</NavLink>)}
    </nav>
    <div id="content" aria-live="polite">
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/income" element={<Income />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </div>
  </main>;
}
