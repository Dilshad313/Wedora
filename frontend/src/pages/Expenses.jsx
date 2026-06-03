import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiDollarSign } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';
import api from '../services/api';

const categories = ['Food', 'Hall', 'Decoration', 'Photography', 'Dress', 'Miscellaneous'];

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadExpenses();
    loadChartData();
  }, []);

  const loadExpenses = async () => {
    try {
      const { data } = await api.get('/expenses');
      setExpenses(data.expenses);
      setTotal(data.total);
    } catch (error) {
      toast.error('Failed to load expenses');
    }
  };

  const loadChartData = async () => {
    try {
      const { data } = await api.get('/expenses/chart-data');
      setChartData(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingExpense) {
        await api.put(`/expenses/${editingExpense._id}`, formData);
        toast.success('Expense updated');
      } else {
        await api.post('/expenses', formData);
        toast.success('Expense added');
      }
      setShowModal(false);
      resetForm();
      loadExpenses();
      loadChartData();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this expense?')) {
      try {
        await api.delete(`/expenses/${id}`);
        toast.success('Expense deleted');
        loadExpenses();
        loadChartData();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const resetForm = () => {
    setEditingExpense(null);
    setFormData({ title: '', amount: '', category: 'Food', date: new Date().toISOString().split('T')[0] });
  };

  const editExpense = (expense) => {
    setEditingExpense(expense);
    setFormData({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date.split('T')[0],
    });
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-playfair font-bold">Expense Tracking</h1>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg"
        >
          <FiPlus /> Add Expense
        </button>
      </div>

      {/* Total Card */}
      <div className="glassmorphism rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500">Total Expenses</p>
            <p className="text-4xl font-bold">₹{total.toLocaleString()}</p>
          </div>
          <FiDollarSign size={48} className="text-primary-500 opacity-50" />
        </div>
      </div>

      {/* Chart */}
      <div className="glassmorphism rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Category Breakdown</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#ec4899" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Expenses List */}
      <div className="space-y-3">
        {expenses.map((expense, idx) => (
          <motion.div
            key={expense._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glassmorphism rounded-xl p-4 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{expense.title}</h3>
              <div className="flex gap-3 text-sm text-gray-500">
                <span>{expense.category}</span>
                <span>{new Date(expense.date).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xl font-bold text-primary-600">₹{expense.amount.toLocaleString()}</span>
              <button onClick={() => editExpense(expense)} className="p-2 hover:bg-gray-100 rounded-lg">
                <FiEdit2 size={18} />
              </button>
              <button onClick={() => handleDelete(expense._id)} className="p-2 hover:bg-red-100 text-red-500 rounded-lg">
                <FiTrash2 size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full"
          >
            <h2 className="text-2xl font-semibold mb-4">{editingExpense ? 'Edit Expense' : 'Add Expense'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Expense Title"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full p-3 rounded-lg border"
              />
              <input
                type="number"
                placeholder="Amount"
                required
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full p-3 rounded-lg border"
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 rounded-lg border"
              >
                {categories.map(cat => <option key={cat}>{cat}</option>)}
              </select>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full p-3 rounded-lg border"
              />
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-primary-500 text-white py-2 rounded-lg">Save</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 border py-2 rounded-lg">Cancel</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Expenses;