import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiUserCheck, FiClock, FiDollarSign, FiCalendar } from 'react-icons/fi';
import api from '../services/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import FoodEstimationCard from '../components/FoodEstimationCard';
import TaskProgress from '../components/TaskProgress';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalGuests: 0,
    totalFamilies: 0,
    confirmedGuests: 0,
    pendingGuests: 0,
    totalExpenses: 0,
    upcomingWedding: null,
  });
  const [expenseChartData, setExpenseChartData] = useState([]);
  const [wedding, setWedding] = useState(null);
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [guestsRes, expensesRes, weddingRes, expenseChartRes] = await Promise.all([
        api.get('/guests?limit=1000'),
        api.get('/expenses'),
        api.get('/wedding'),
        api.get('/expenses/chart-data'),
      ]);

      const allGuests = guestsRes.data.guests || [];
      setGuests(allGuests);
      
      const totalFamilies = guestsRes.data.total;
      const confirmedIndividual = allGuests
        .filter(g => g.status === 'Confirmed')
        .reduce((sum, g) => sum + g.familyMembers, 0);
      const invitedIndividual = allGuests
        .filter(g => g.status === 'Invited')
        .reduce((sum, g) => sum + g.familyMembers, 0);
      const totalIndividual = allGuests.reduce((sum, g) => sum + g.familyMembers, 0);

      setStats({
        totalGuests: totalIndividual,
        totalFamilies,
        confirmedGuests: confirmedIndividual,
        pendingGuests: invitedIndividual,
        totalExpenses: expensesRes.data.total || 0,
        upcomingWedding: weddingRes.data?.weddingDate,
      });

      setWedding(weddingRes.data);
      setExpenseChartData(expenseChartRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  const statCards = [
    { title: 'Total Individuals', value: stats.totalGuests, icon: FiUsers, color: 'from-blue-500 to-cyan-500' },
    { title: 'Total Families', value: stats.totalFamilies, icon: FiUsers, color: 'from-green-500 to-emerald-500' },
    { title: 'Confirmed Guests', value: stats.confirmedGuests, icon: FiUserCheck, color: 'from-purple-500 to-pink-500' },
    { title: 'Pending RSVPs', value: stats.pendingGuests, icon: FiClock, color: 'from-yellow-500 to-orange-500' },
    { title: 'Total Expenses', value: `₹${stats.totalExpenses.toLocaleString()}`, icon: FiDollarSign, color: 'from-red-500 to-rose-500' },
  ];

  const COLORS = ['#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#06b6d4'];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-playfair font-bold">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's your wedding planning overview.</p>
        {wedding?.weddingDate && (
          <div className="mt-2 flex items-center gap-2 text-primary-600">
            <FiCalendar />
            <span>Wedding Day: {new Date(wedding.weddingDate).toLocaleDateString()}</span>
            <span className="text-sm">
              ({Math.ceil((new Date(wedding.weddingDate) - new Date()) / (1000 * 60 * 60 * 24))} days left)
            </span>
          </div>
        )}
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className={`glassmorphism rounded-xl p-4 bg-gradient-to-br ${card.color} bg-opacity-10`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{card.title}</p>
                <p className="text-2xl font-bold mt-1">{card.value}</p>
              </div>
              <card.icon size={32} className="text-gray-400" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Expense Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glassmorphism rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Expense Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseChartData}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {expenseChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Food Estimation */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <FoodEstimationCard guests={guests} />
        </motion.div>
      </div>

      {/* Task Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glassmorphism rounded-xl p-6"
      >
        <TaskProgress />
      </motion.div>
    </div>
  );
};

export default Dashboard;