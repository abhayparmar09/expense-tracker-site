import axios from 'axios';

const API_URL = 'https://expense-tracker-site-k2x2.onrender.com/api/transactions';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const getTransactions = async () => {
  const response = await api.get('/');
  return response.data;
};

const addTransaction = async (transactionData) => {
  const response = await api.post('/', transactionData);
  return response.data;
};

const deleteTransaction = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

const updateTransaction = async (id, transactionData) => {
  const response = await api.put(`/${id}`, transactionData); 
  return response.data;
};

const transactionService = {
  getTransactions,
  addTransaction,
  deleteTransaction,
  updateTransaction,
};

export default transactionService;
