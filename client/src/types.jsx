import { ShieldCheck, Zap, PieChart } from 'lucide-react';
export const chartData = [
  { month: 'Jan', expenses: 1200, income: 2500 },
  { month: 'Feb', expenses: 980, income: 2700 },
  { month: 'Mar', expenses: 1500, income: 2400 },
  { month: 'Apr', expenses: 1100, income: 3200 },
  { month: 'May', expenses: 1700, income: 3100 },
  { month: 'Jun', expenses: 1300, income: 3800 },
];

export const features = [
  {
    id: 1,
    title: 'Create Account',
    description: 'Sign up in seconds and verify your identity with our secure, encrypted onboarding process.',
    icon: <ShieldCheck className="text-white" size={24} />,
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    id: 2,
    title: 'Add Expenses',
    description: 'Track every penny. Scan receipts or connect your bank for automatic transaction logging.',
    icon: <Zap className="text-white" size={24} />,
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 3,
    title: 'Create Budget',
    description: 'Set smart limits and receive instant notifications before you overspend.',
    icon: <PieChart className="text-white" size={24} />,
    gradient: 'from-orange-400 to-amber-500',
  },
];