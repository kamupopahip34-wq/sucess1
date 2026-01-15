
import React, { useState } from 'react';
import { useApp } from '../state/store';
import { UserRole } from '../types';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { setCurrentUser } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: 'fa-chart-line' },
    { path: '/admin/tasks', label: 'Manage Tasks', icon: 'fa-list-check' },
    { path: '/admin/proofs', label: 'Review Proofs', icon: 'fa-file-signature' },
    { path: '/admin/withdrawals', label: 'Withdrawals', icon: 'fa-money-bill-transfer' },
    { path: '/admin/users', label: 'User Management', icon: 'fa-users' },
    { path: '/admin/logs', label: 'Activity Logs', icon: 'fa-history' },
    { path: '/admin/settings', label: 'Settings', icon: 'fa-cog' },
  ];

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/login');
  };

  return (
    <aside className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${collapsed ? 'w-20' : 'w-64'} h-screen sticky top-0`}>
      <div className="p-4 flex items-center justify-between border-b border-slate-700">
        {!collapsed && <span className="font-bold text-xl text-blue-400 tracking-tight">AdminPanel</span>}
        <button onClick={() => setCollapsed(!collapsed)} className="p-2 hover:bg-slate-800 rounded transition-colors">
          <i className={`fas ${collapsed ? 'fa-angles-right' : 'fa-angles-left'}`}></i>
        </button>
      </div>
      <nav className="flex-1 mt-4 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center p-4 transition-all duration-200 hover:bg-blue-600/50 ${location.pathname === item.path ? 'bg-blue-600 border-r-4 border-white' : ''}`}
          >
            <i className={`fas ${item.icon} ${collapsed ? 'mx-auto' : 'mr-4'} w-5 text-center text-lg`}></i>
            {!collapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <button onClick={handleLogout} className="flex items-center w-full p-2 hover:bg-red-600 rounded text-red-400 hover:text-white transition-all">
          <i className={`fas fa-sign-out-alt ${collapsed ? 'mx-auto' : 'mr-4'}`}></i>
          {!collapsed && <span className="font-bold">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export const UserBottomNav: React.FC = () => {
  const location = useLocation();
  const menuItems = [
    { path: '/', label: 'Earn', icon: 'fa-rocket' },
    { path: '/balance', label: 'Wallet', icon: 'fa-wallet' },
    { path: '/withdrawals', label: 'Cashout', icon: 'fa-paper-plane' },
    { path: '/profile', label: 'Me', icon: 'fa-user-astronaut' },
  ];

  return (
    <nav className="fixed bottom-4 left-4 right-4 glass border border-white/20 flex justify-around items-center h-18 z-50 px-2 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
      {menuItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-all duration-300 relative ${isActive ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            {isActive && (
              <span className="absolute -top-1 w-8 h-1 bg-blue-600 rounded-full animate-pulse"></span>
            )}
            <i className={`fas ${item.icon} ${isActive ? 'text-xl' : 'text-lg'} transition-all`}></i>
            <span className={`text-[10px] uppercase font-black tracking-widest ${isActive ? 'opacity-100' : 'opacity-70'}`}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useApp();
  const isAdmin = currentUser?.role === UserRole.ADMIN;

  if (!currentUser) return <div className="min-h-screen animated-bg p-4 flex items-center justify-center">{children}</div>;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {isAdmin && <AdminSidebar />}
      <main className={`flex-1 relative ${!isAdmin ? 'pb-28' : ''}`}>
        <div className="p-4 sm:p-8 max-w-7xl mx-auto">
          {children}
        </div>
        {!isAdmin && <UserBottomNav />}
      </main>
    </div>
  );
};
