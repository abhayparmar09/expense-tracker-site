

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import { FaSignInAlt, FaUserPlus } from 'react-icons/fa'; 

const AuthHeader = () => {
  const { user } = useAuth(); 

  return (
    
    <header className="bg-white/95 backdrop-blur-md text-gray-800 p-4 shadow-md sticky top-0 z-40 border-b border-gray-100">
      <div className="container mx-auto flex justify-between items-center max-w-6xl">
        
        
        <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold text-lg">F</div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Fintech<span className="text-purple-600">Flow</span></span>
        </Link>
        
        <nav>
          <ul className="flex space-x-4 items-center">
            
            {user ? (
                <li>
                    <Link 
                        to="/dashboard" 
                        className="flex items-center space-x-1 py-2 px-3 rounded-md font-semibold text-purple-600 hover:bg-purple-100 transition-colors"
                    >
                        Dashboard
                    </Link>
                </li>
            ) : (
                <>
                    <li>
                        <Link 
                            to="/login" 
                            className="flex items-center space-x-1 py-2 px-3 rounded-md font-semibold text-gray-600 hover:text-purple-600 hover:bg-gray-50 transition-colors"
                        >
                            <FaSignInAlt size={14} /> 
                            <span className='hidden sm:inline'>Login</span>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/register" 
                            className="flex items-center space-x-1 py-2 px-4 rounded-full font-bold bg-purple-600 text-white hover:bg-purple-700 transition-colors shadow-md"
                        >
                            <FaUserPlus size={14} /> 
                            <span className='hidden sm:inline'>Sign Up</span>
                        </Link>
                    </li>
                </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default AuthHeader;