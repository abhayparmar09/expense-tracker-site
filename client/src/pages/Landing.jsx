
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Menu, X, ArrowUpRight } from 'lucide-react';
import PhoneMockup from '../components/ui/PhoneMockup';
import CustomChart from '../components/ui/CustomChart';
import { chartData, features } from '../types';
import { FaInstagram, FaTwitter } from 'react-icons/fa';

const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full relative overflow-x-hidden font-sans bg-white">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-200/40 rounded-full blur-[60px] sm:blur-[100px] -z-10 mix-blend-multiply animate-pulse"></div>
      <div className="absolute top-[40%] left-[-100px] sm:left-[-200px] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-pink-200/40 rounded-full blur-[60px] sm:blur-[100px] -z-10 mix-blend-multiply"></div>
      
      {/* Navbar with Links */}
      <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-4 sm:py-6'}`}>
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold text-lg">F</div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Fintech<span className="text-purple-600">Flow</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-4 font-medium text-gray-600">
            <Link to="/login" className="px-5 py-2.5 rounded-full text-sm font-semibold text-gray-900 hover:bg-purple-50 hover:text-purple-600 transition-all">Login</Link>
            <Link to="/register" className="px-6 py-2.5 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">Signup</Link>
          </div>

          <button className="md:hidden text-gray-900 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
             <div className="absolute top-full left-0 w-full bg-white border-b shadow-lg md:hidden flex flex-col p-4 gap-3 animate-fade-in-up">
                 <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-3 bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition-colors">Login</Link>
                 <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors">Signup</Link>
             </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-12 sm:pt-20 sm:pb-20 lg:pt-32 lg:pb-32 container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left z-10 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-4 sm:mb-6">
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span></span>
              #1 Expense Tracker 2026
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-4 sm:mb-6 tracking-tight">
              We Guarantee The Worthiness Of Every <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400">Money Transaction</span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-500 mb-6 sm:mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Take full control of your finances with real-time tracking, smart budgeting, and investment insights. Experience the future of banking today.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/register" className="w-full sm:w-auto group px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-bold text-lg shadow-xl shadow-purple-200 transition-all hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2">
                SignUp <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-gray-200 text-gray-700 font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow-md group">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                  <Play size={14} fill="currentColor" className="text-gray-900 group-hover:text-purple-600" />
                </div>
                Watch Video
              </button>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="flex-1 relative w-full flex justify-center lg:justify-end z-10 mt-8 lg:mt-0">
            <div className="absolute top-0 right-0 lg:-right-10 w-[200px] h-[300px] lg:w-[300px] lg:h-[400px] rounded-[30px] overflow-hidden shadow-2xl animate-float-delayed hidden md:block rotate-6 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Happy user paying" 
                    className="w-full h-full object-cover opacity-90 hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent"></div>
            </div>
            <div className="relative z-10 transform lg:-translate-x-12"><PhoneMockup /></div>
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section className="py-16 sm:py-24 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
                <span className="text-orange-500 font-bold tracking-wider uppercase text-xs sm:text-sm">Analytics</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 text-gray-900">We Make Money Work In Your Favor.</h2>
                <p className="mt-4 text-gray-500 text-base sm:text-lg">Visualize your income and expenses with our beautiful, real-time charts. No more guessing where your money went.</p>
            </div>
            <div className="bg-white rounded-[2rem] sm:rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 p-4 sm:p-8 md:p-16 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400"></div>
                <CustomChart data={chartData} />
            </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {features.map((feature) => {
                    return (
                        <div key={feature.id} className="group bg-white p-8 sm:p-10 rounded-[2rem] hover:shadow-xl transition-all duration-500 border border-gray-100 relative overflow-hidden">
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-bl-[100px] transition-transform group-hover:scale-150 duration-700`}></div>
                            <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg mb-6 sm:mb-8 transform group-hover:-translate-y-2 transition-transform duration-300`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{feature.title}</h3>
                            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">{feature.description}</p>
                        </div>
                    );
                })}
            </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 sm:py-24 relative">
        <div className="container mx-auto px-4 sm:px-6">
            <div className="bg-gray-900   rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-24 text-center relative overflow-hidden">
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-6 sm:mb-8">Ready to upgrade your financial life?</h2>
                    <p className="text-gray-400 text-base sm:text-lg mb-8 sm:mb-10">Join millions of users who are already saving smarter. Download Fintech Flow today.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                         <Link to="/register" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-gray-900 font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                            Get started for free
                         </Link>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <Link to="/" className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold text-xs">F</div>
                <span className="font-bold text-lg text-gray-900">FintechFlow</span>
            </Link>
            <div className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Fintech Flow Inc. All rights reserved.
            </div>
            <div className="flex gap-6">
               <FaTwitter className="text-purple-600" size={24} /><a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">Twitter</a>
               <FaInstagram className="text-purple-600" size={24} /><a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">Instagram</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;