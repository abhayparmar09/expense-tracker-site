import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import transactionService from '../api/transactions';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import FilterSort from '../components/FilterSort';
import Spinner from '../components/Spinner';
import { toast } from 'react-toastify';
import DashboardHeader from '../components/DashboardHeader'; 
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react'; 
import { FaRupeeSign } from 'react-icons/fa';

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch transactions from backend
  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const data = await transactionService.getTransactions();
      setTransactions(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch transactions');
      if (error.response && error.response.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (!user && !authLoading) {
      navigate('/login');
    } else if (user) {
      fetchTransactions();
    }
  }, [user, navigate, authLoading, fetchTransactions]);

  const onDeleteTransaction = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction._id !== id)
    );
  };

  const onTransactionAdded = () => {
    fetchTransactions(); 
  };

  // Calculate balance, income, expense
  const amounts = transactions.map((transaction) => transaction.amount);
  const total = useMemo(() => amounts.reduce((acc, item) => (acc += item), 0).toFixed(2), [amounts]);
  const income = useMemo(() =>
    amounts.filter((item) => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2),
    [amounts]
  );
  const expense = useMemo(() =>
    (amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2),
    [amounts]
  );

  // Filtered transactions for display (Search and Filter)
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((transaction) =>
        transaction.text.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter((transaction) =>
        selectedCategory === 'All'
          ? true
          : transaction.category === selectedCategory
      );
  }, [transactions, searchTerm, selectedCategory]);

  if (authLoading || loading) {
    return <Spinner />;
  }

  return (
    <>
      <DashboardHeader /> 
      
      <div className="container mx-auto p-4 sm:p-6 max-w-6xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center mt-8 mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">
            Welcome Back!
          </span>
        </h1>
        <p className="text-xl text-gray-500 mb-10 text-center">Your Personal Expense Tracker Dashboard</p>
        <div className="bg-white p-6 sm:p-8 rounded-[1.5rem] shadow-xl border border-gray-100 mb-10 transition-all hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-gray-700 flex items-center gap-2">
            <FaRupeeSign className="text-purple-600" size={24} /> Overall Balance
          </h2>
          <div className={`text-5xl font-extrabold text-center mb-6 py-4 rounded-xl ${
            total < 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
          }`}>
            ₹{total}
          </div>
          <div className="flex flex-col sm:flex-row justify-between text-lg space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl text-center flex-1 shadow-md">
              <h4 className="text-green-700 font-semibold mb-1 flex items-center justify-center gap-2"><TrendingUp size={20}/> Income</h4>
              <p className="font-bold text-3xl text-green-800">₹{income}</p>
            </div>
            <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-xl text-center flex-1 shadow-md">
              <h4 className="text-red-700 font-semibold mb-1 flex items-center justify-center gap-2"><TrendingDown size={20}/> Expense</h4>
              <p className="font-bold text-3xl text-red-800">₹{expense}</p>
            </div>
          </div>
        </div>

        {/* CRUD operations */}
        <ExpenseForm onTransactionAdded={onTransactionAdded} />

        {/* Search & filter */}
        <FilterSort
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <ExpenseList transactions={filteredTransactions} onDeleteTransaction={onDeleteTransaction} />
      </div>
    </>
  );
};

export default Dashboard;