import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Finance = () => <div><h2>Finance</h2></div>;
const Employees = () => <div><h2>Employees</h2></div>;
const Clients = () => <div><h2>Clients</h2></div>;
const Admin = () => <div><h2>Admin</h2></div>;

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div style={{ padding: 16 }}>
        <h1>Omrani Building</h1>
        <nav style={{ display: 'flex', gap: 12 }}>
          <Link to="/finance">Finance</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/clients">Clients</Link>
          <Link to="/admin">Admin</Link>
        </nav>
        <div style={{ marginTop: 16 }}>
          <Routes>
            <Route path="/finance" element={<Finance />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Finance />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};
