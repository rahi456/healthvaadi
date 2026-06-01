import React, { useState } from 'react';
import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Mail,
  LogOut,
  Menu,
  X,
  Leaf,
  ChevronRight,
} from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';
import { AdminUsers } from './AdminUsers';
import { AdminEmails } from './AdminEmails';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const navItems = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  // { label: 'List of Users', path: '/admin/users', icon: Users, end: false },
  { label: 'Email Requests & Enquiries', path: '/admin/emails', icon: Mail, end: false },
];

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const { logout, username } = useAdminAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-16'
        } bg-hv-forest text-white flex flex-col transition-all duration-300 ease-in-out flex-shrink-0`}
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-green-700">
          <div className="flex items-center space-x-2 overflow-hidden">
            <div className="bg-amber-400 p-1.5 rounded-full flex-shrink-0">
              <Leaf size={16} className="text-hv-forest" fill="currentColor" />
            </div>
            {sidebarOpen && (
              <span className="font-serif text-lg font-bold text-amber-400 whitespace-nowrap">
                HealthVadi™
              </span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto p-1 rounded hover:bg-green-700 transition-colors"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Admin Label */}
        {sidebarOpen && (
          <div className="px-4 py-3 bg-green-900">
            <p className="text-xs text-green-300 uppercase tracking-widest font-semibold">
              Admin Panel
            </p>
          </div>
        )}

        {/* Nav Items */}
        <nav className="flex-1 py-4">
          {navItems.map(({ label, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 transition-all duration-200 group relative
                ${
                  isActive
                    ? 'bg-amber-400 text-hv-forest font-semibold'
                    : 'text-green-100 hover:bg-green-700'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-0 h-full w-1 bg-amber-600 rounded-r" />
                  )}
                  <Icon size={20} className="flex-shrink-0" />
                  {sidebarOpen && (
                    <>
                      <span className="text-sm flex-1">{label}</span>
                      {isActive && <ChevronRight size={14} />}
                    </>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-green-700 p-4 space-y-2">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 text-green-200 hover:text-white hover:bg-green-700 w-full px-2 py-2 rounded transition-colors"
          >
            <Leaf size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Back to Site</span>}
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-red-300 hover:text-white hover:bg-red-700 w-full px-2 py-2 rounded transition-colors"
          >
            <LogOut size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 flex-shrink-0">
          <div>
            <h1 className="text-lg font-semibold text-hv-forest">Admin Dashboard</h1>
            <p className="text-xs text-gray-400">Healthvadi Management System</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-hv-forest flex items-center justify-center text-white text-sm font-bold">
              {username?.[0]?.toUpperCase() ?? 'A'}
            </div>
            <span className="text-sm text-gray-600">{username ?? 'Admin'}</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="emails" element={<AdminEmails />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};
