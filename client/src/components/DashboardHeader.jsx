import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User } from 'lucide-react';
import { toast } from 'react-toastify';

const DashboardHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const userName = user && user.name ? user.name.split(' ')[0] : 'User';

  const onLogout = () => {
    logout();
    toast.info('You have been logged out.');
    navigate('/');
  };

  return (
    <nav className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100 py-4">
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center max-w-6xl">
        
        {/* Logo/Brand */}
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold text-lg">F</div>
          <span className="font-bold text-xl tracking-tight text-gray-900">Fintech<span className="text-purple-600">Flow</span></span>
        </Link>

        {/* User Info and Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
            <User size={16} className="text-purple-600" />
            <span className="text-sm font-semibold text-gray-800">Hi, {userName}</span>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all shadow-md shadow-red-100"
          >
            <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default DashboardHeader;