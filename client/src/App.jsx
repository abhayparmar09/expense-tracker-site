
import React from 'react';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; 
import PrivateRoute from './components/PrivateRoute'; 
 import Header from './components/Header';
import LandingPage from './pages/Landing'; 
import LoginPage from './pages/Login'; 
import RegisterPage from './pages/Register'; 
import DashboardPage from './pages/Dashboard'; 
import { ToastContainer } from 'react-toastify'; 


const App = () => {
  return (
    <div className="w-full min-h-screen bg-white selection:bg-purple-100 selection:text-purple-900">
      <Router>
        <AuthProvider>
           <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} /> 

          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route 
                path="/dashboard" 
                element={
                    <PrivateRoute>
                    
                        <DashboardPage />
                    </PrivateRoute>
                } 
            />
            
            <Route path="*" element={<div className="text-center pt-20 text-2xl font-bold">404 | Not Found</div>} />
          </Routes>

        </AuthProvider>
      </Router>
    </div>
  );
};

export default App;
