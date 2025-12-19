
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSignOutAlt, FaUser } from 'react-icons/fa';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-purple-600 text-white p-4 shadow-md sticky top-0 z-40">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="text-2xl font-bold">
          Expense Tracker
        </Link>
        <nav>
          <ul className="flex space-x-4 items-center">
            {user && (
              <>
                <li className='hidden sm:block'>
                    <span className="flex items-center space-x-1 font-semibold bg-purple-500/50 p-2 rounded-full px-4 text-sm">
                        <FaUser size={14} />
                        <span>{user.name || user.email}</span> 
                    </span>
                </li>
                <li>
                    <button onClick={onLogout} className="flex items-center space-x-1 py-2 px-3 rounded-md font-semibold bg-purple-700 hover:bg-purple-800 transition-colors">
                      <FaSignOutAlt />
                      <span className='hidden sm:inline'>Logout</span>
                    </button>
                  </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;