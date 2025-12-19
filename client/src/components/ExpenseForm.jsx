
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import transactionService from '../api/transactions';
import { PlusCircle } from 'lucide-react'; 
const ExpenseForm = ({ onTransactionAdded }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('General');

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!text || !amount) {
      toast.error('Please add text and amount');
      return;
    }

    
    if (isNaN(amount) || parseFloat(amount) === 0) {
        toast.error('Amount must be a valid non-zero number');
        return;
    }


    const newTransaction = {
      text,
      amount: parseFloat(amount), 
      category,
    };

    try {
      await transactionService.addTransaction(newTransaction);
      toast.success('Transaction added!');
      setText('');
      setAmount('');
      setCategory('General');
      onTransactionAdded(); 
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add transaction');
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-[1.5rem] shadow-xl border border-gray-100 mb-6">
      <h3 className="text-2xl font-bold mb-6 text-gray-700 flex items-center gap-2">
         <PlusCircle className="text-purple-600" size={24} /> Add New Transaction
      </h3>
      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
     
        <div className="md:col-span-1">
          <label htmlFor="text" className="block text-gray-700 font-semibold mb-1">Description</label>
          <input
            type="text"
            id="text"
  
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="E.g., Salary, Starbucks, Rent..."
            required
          />
        </div>
        
       
        <div className="md:col-span-1">
          <label htmlFor="amount" className="block text-gray-700 font-semibold mb-1">Amount (±)</label>
          <input
            type="number"
            id="amount"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="+1000 for income, -50 for expense"
            required
          />
        </div>

        {/* Category Select */}
        <div className="md:col-span-1">
          <label htmlFor="category" className="block text-gray-700 font-semibold mb-1">Category</label>
          <select
            id="category"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm appearance-none bg-white"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="General">General</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Salary">Salary</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Bills">Bills</option>
          </select>
        </div>
        
        {/* Submit Button */}
        <div className="flex items-end md:col-span-1 pt-4 md:pt-0">
          <button
            type="submit"
            className="w-full group px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-bold hover:scale-[1.01] transition-all shadow-lg shadow-purple-200 hover:shadow-xl"
          >
            Add Transaction
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;