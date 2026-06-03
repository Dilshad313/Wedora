import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import api from '../services/api';
import { FiUsers, FiCheckCircle, FiDollarSign, FiCalendar } from 'react-icons/fi';

const Home = () => {
  const { user } = useAuth();
  const [wedding, setWedding] = useState(null);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchWedding();
    fetchStats();
  }, []);

  const fetchWedding = async () => {
    try {
      const { data } = await api.get('/wedding');
      setWedding(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/guests?limit=1');
      const guestsRes = await api.get('/guests?limit=1000');
      const expensesRes = await api.get('/expenses');
      
      const totalFamilies = guestsRes.data.total;
      const confirmedGuests = guestsRes.data.guests?.filter(g => g.status === 'Confirmed').reduce((sum, g) => sum + g.familyMembers, 0) || 0;
      
      setStats({
        totalFamilies,
        confirmedGuests,
        totalExpenses: expensesRes.data.total || 0,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-hidden"
      >
        {/* Hero Section */}
        <div className="relative py-20 px-4 text-center">
          <div className="absolute inset-0 hero-gradient opacity-30" />
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative z-10"
          >
            <h1 className="text-5xl md:text-7xl font-playfair font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Plan Your Perfect Wedding
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Everything you need to manage guests, track expenses, and organize your special day.
            </p>
            {!user ? (
              <div className="flex gap-4 justify-center">
                <Link
                  to="/register"
                  className="px-8 py-3 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-full font-semibold hover:shadow-lg transition-all"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-3 border-2 border-primary-500 text-primary-600 rounded-full font-semibold hover:bg-primary-50 transition-all"
                >
                  Login
                </Link>
              </div>
            ) : (
              <Link
                to="/dashboard"
                className="px-8 py-3 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-full font-semibold hover:shadow-lg transition-all inline-block"
              >
                Go to Dashboard
              </Link>
            )}
          </motion.div>
        </div>

        {/* Wedding Details Preview */}
        {wedding && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-4xl mx-auto px-4 py-12"
          >
            <div className="glassmorphism rounded-2xl p-6 md:p-8">
              <h2 className="text-3xl font-playfair font-bold text-center mb-8">Wedding Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-gray-500">Bride</p>
                  <p className="text-xl font-semibold">{wedding.brideName}</p>
                  {wedding.bridePhoto && (
                    <img src={wedding.bridePhoto} alt="Bride" className="w-32 h-32 rounded-full object-cover mx-auto mt-2" />
                  )}
                </div>
                <div className="text-center">
                  <p className="text-gray-500">Groom</p>
                  <p className="text-xl font-semibold">{wedding.groomName}</p>
                  {wedding.groomPhoto && (
                    <img src={wedding.groomPhoto} alt="Groom" className="w-32 h-32 rounded-full object-cover mx-auto mt-2" />
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-center">
                <div>
                  <FiCalendar className="mx-auto mb-2 text-primary-500" size={24} />
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">{new Date(wedding.weddingDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Time</p>
                  <p className="font-medium">{wedding.weddingTime}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Venue</p>
                  <p className="font-medium truncate">{wedding.venue}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Contact</p>
                  <p className="font-medium">{wedding.contactNumber}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Features Section */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-playfair font-bold text-center mb-12">Everything You Need</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: FiUsers, title: 'Guest Management', desc: 'Track guests, send invitations, manage RSVPs' },
              { icon: FiDollarSign, title: 'Expense Tracking', desc: 'Monitor budget and categorize spending' },
              { icon: FiCheckCircle, title: 'Task Management', desc: 'Stay on top of wedding preparations' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="glassmorphism rounded-xl p-6 text-center hover:shadow-xl transition-all"
              >
                <feature.icon className="mx-auto mb-4 text-primary-500" size={40} />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;