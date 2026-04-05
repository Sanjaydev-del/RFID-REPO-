import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import LiveTapFeed from './LiveTapFeed';

export default function DashboardLayout() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <Sidebar role={user.role} />
      <Navbar user={user} />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
      {(user.role === 'admin' || user.role === 'superadmin') && <LiveTapFeed />}
    </div>
  );
}
