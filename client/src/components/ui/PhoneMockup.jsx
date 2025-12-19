import React from 'react';
import { ShoppingBag, Wallet, Coffee, Car, ArrowDownLeft } from 'lucide-react';

const mockTransactions = [
  { id: 1, title: 'Apple Store', category: 'Electronics', amount: -1299.00, icon: 'bag', color: 'bg-orange-100 text-orange-600' },
  { id: 2, title: 'Freelance', category: 'Income', amount: 3500.00, icon: 'wallet', color: 'bg-green-100 text-green-600' },
  { id: 3, title: 'Starbucks', category: 'Food', amount: -14.50, icon: 'coffee', color: 'bg-pink-100 text-pink-600' },
  { id: 4, title: 'Uber', category: 'Transport', amount: -24.00, icon: 'car', color: 'bg-purple-100 text-purple-600' },
];

const getIcon = (iconName) => {
    switch(iconName) {
        case 'bag': return ShoppingBag;
        case 'wallet': return Wallet;
        case 'coffee': return Coffee;
        case 'car': return Car;
        default: return ShoppingBag;
    }
}

const PhoneMockup = () => {
  return (
    <div className="relative mx-auto border-gray-900 dark:border-gray-900 bg-gray-900 border-[10px] sm:border-[14px] rounded-[2rem] sm:rounded-[2.5rem] h-[550px] sm:h-[600px] w-[280px] sm:w-[300px] shadow-2xl flex flex-col overflow-hidden animate-float">
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-[28px] sm:h-[32px] w-[100px] sm:w-[120px] bg-black rounded-b-[16px] sm:rounded-b-[18px] z-20"></div>

      <div className="h-[28px] sm:h-[32px] bg-white w-full absolute top-0 left-0 z-10"></div>
      <div className="flex-1 bg-white overflow-y-auto relative w-full h-full pt-10 sm:pt-12 px-3 sm:px-4 pb-4 font-sans">
        
        <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-2xl p-4 sm:p-5 text-white shadow-lg shadow-purple-200 mb-5 sm:mb-6 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white opacity-10 rounded-full blur-xl group-hover:scale-110 transition-transform duration-700"></div>
          <p className="text-xs font-medium opacity-80 mb-1">Total Balance</p>
          <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">₹12,450.00</h3>
          <div className="flex gap-3">
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1 text-xs">
              <ArrowDownLeft size={12} /> +2.4%
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3 sm:space-y-4">
            <div className="flex justify-between items-center mb-1 sm:mb-2">
                <h4 className="font-bold text-gray-800 text-sm">Recent Transactions</h4>
                <span className="text-xs text-purple-500 font-semibold cursor-pointer">View All</span>
            </div>

            {mockTransactions.map((t) => {
                const Icon = getIcon(t.icon);
                return (
                    <div 
                        key={t.id} 
                        className="flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-gray-100"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${t.color}`}>
                                <Icon size={14} className="sm:w-4 sm:h-4" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-800">{t.title}</p>
                                <p className="text-[10px] text-gray-400">{t.category}</p>
                            </div>
                        </div>
                        <span className={`text-xs font-bold ${t.amount > 0 ? 'text-green-500' : 'text-gray-800'}`}>
                            {t.amount > 0 ? '+' : ''}{t.amount.toFixed(2)}
                        </span>
                    </div>
                );
            })}
             <div className="space-y-2 pt-2">
                <div className="h-2 bg-gray-100 rounded w-full animate-pulse"></div>
                <div className="h-2 bg-gray-100 rounded w-2/3 animate-pulse"></div>
            </div>
        </div>

        {/* Bottom Nav Mockup */}
        <div className="sticky bottom-0 left-0 right-0 h-16 pt-2 bg-white flex justify-center">
             <div className="w-11/12 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-gray-100 p-2 flex justify-around">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600"><Wallet size={16}/></div>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400"><ShoppingBag size={16}/></div>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400"><Coffee size={16}/></div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default PhoneMockup;