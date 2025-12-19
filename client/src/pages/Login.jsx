import React, { useState, useEffect } from 'react';
import { FaSignInAlt } from 'react-icons/fa';
import { useNavigate, Link } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext'; 
import { toast } from 'react-toastify'; 
import AuthHeader from '../components/AuthHeader'; 

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { email, password } = formData;
  const navigate = useNavigate();
  const { user, login } = useAuth(); 


  useEffect(() => {
    if (user) {
      navigate('/dashboard'); 
    }
  }, [user, navigate]);

  
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  
  const onSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please enter all fields');
      return;
    }

   
    const success = await login({ email, password });
    if (success) {
      toast.success('Login Successful!');
      navigate('/dashboard'); 
    }
    
  };

  return (
    <>
      <AuthHeader /> 
      
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-white p-4 sm:p-6">
        <div className="bg-white p-8 sm:p-10 rounded-[2rem] shadow-2xl border border-gray-100 w-full max-w-md animate-fade-in-up">
          <section className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-gray-900 flex items-center justify-center space-x-3">
              <FaSignInAlt className="text-purple-600 text-3xl" /> 
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">Welcome Back!</span>
            </h1>
            <p className="text-gray-500 mt-2 text-lg">Log in to your Expense Tracker dashboard</p>
          </section>

          <section className="form">
            <form onSubmit={onSubmit}>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-1">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm"
                  id="email"
                  name="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={onChange}
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="password" className="block text-gray-700 font-semibold mb-1">Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm"
                  id="password"
                  name="password"
                  value={password}
                  placeholder="Enter password"
                  onChange={onChange}
                  required
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full group px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-bold text-lg shadow-lg shadow-purple-200 transition-all hover:scale-[1.01] hover:shadow-xl hover:shadow-purple-300"
                >
                  Login
                </button>
              </div>
            </form>
          </section>
          
          <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account? 
              <Link to="/register" className="text-purple-600 hover:text-pink-500 font-semibold ml-1 transition-colors">Register here</Link>
          </p>

        </div>
      </div>
    </>
  );
};

export default Login;