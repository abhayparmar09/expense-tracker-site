import React from 'react';
import { FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import transactionService from '../api/transactions';

const ExpenseList = ({ transactions, onDeleteTransaction }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await transactionService.deleteTransaction(id);
        toast.success('Transaction deleted!');
        onDeleteTransaction(id); 
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete transaction');
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">History</h3>
      {transactions.length === 0 ? (
        <p className="text-gray-600">No transactions yet. Add some above!</p>
      ) : (
        <ul className="space-y-3">
          {transactions.map((transaction) => (
            <li
              key={transaction._id}
              className={`flex justify-between items-center bg-gray-50 p-3 rounded-lg border-r-4 ${
                transaction.amount < 0 ? 'border-red-500' : 'border-green-500'
              }`}
            >
              <div>
                <span className="font-medium text-gray-800">{transaction.text}</span>
                <span className="text-sm text-gray-500 ml-2">({transaction.category})</span>
              </div>
              <div className="flex items-center space-x-3">
                <span
                  className={`font-semibold ${
                    transaction.amount < 0 ? 'text-red-600' : 'text-green-600'
                  }`}
                >
                  {transaction.amount < 0 ? '-' : '+'}₹{Math.abs(transaction.amount).toFixed(2)}
                </span>
                <button
                  onClick={() => handleDelete(transaction._id)}
                  className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100 transition-colors"
                >
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;