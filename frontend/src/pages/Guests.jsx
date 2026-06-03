import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../services/api';

const Guests = () => {
  const [guests, setGuests] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingGuest, setEditingGuest] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    familyMembers: 1,
    status: 'Not Invited',
  });

  const loadGuests = async () => {
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const { data } = await api.get('/guests', { params });
      setGuests(data.guests);
      setTotal(data.total);
    } catch (error) {
      toast.error('Failed to load guests');
    }
  };

  useEffect(() => {
    loadGuests();
  }, [page, search, statusFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingGuest) {
        await api.put(`/guests/${editingGuest._id}`, formData);
        toast.success('Guest updated');
      } else {
        await api.post('/guests', formData);
        toast.success('Guest added');
      }
      setShowModal(false);
      resetForm();
      loadGuests();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/guests/${id}`);
        toast.success('Guest deleted');
        loadGuests();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const resetForm = () => {
    setEditingGuest(null);
    setFormData({ name: '', phone: '', address: '', familyMembers: 1, status: 'Not Invited' });
  };

  const editGuest = (guest) => {
    setEditingGuest(guest);
    setFormData({
      name: guest.name,
      phone: guest.phone,
      address: guest.address,
      familyMembers: guest.familyMembers,
      status: guest.status,
    });
    setShowModal(true);
  };

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-playfair font-bold">Guest Management</h1>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition"
        >
          <FiPlus /> Add Guest
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
        >
          <option value="">All Status</option>
          <option value="Not Invited">Not Invited</option>
          <option value="Invited">Invited</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Not Coming">Not Coming</option>
        </select>
      </div>

      {/* Guest List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {guests.map((guest, idx) => (
          <motion.div
            key={guest._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="glassmorphism rounded-xl p-4 hover:shadow-xl transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{guest.name}</h3>
                <p className="text-sm text-gray-500">{guest.phone}</p>
                <p className="text-sm mt-1">{guest.address}</p>
                <div className="mt-2 flex gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30">
                    Family: {guest.familyMembers}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    guest.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                    guest.status === 'Invited' ? 'bg-blue-100 text-blue-700' :
                    guest.status === 'Not Coming' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {guest.status}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => editGuest(guest)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <FiEdit2 size={18} />
                </button>
                <button onClick={() => handleDelete(guest._id)} className="p-2 hover:bg-red-100 text-red-500 rounded-lg">
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-4 py-2 rounded-lg border disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">Page {page} of {totalPages}</span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
            className="px-4 py-2 rounded-lg border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-semibold mb-4">{editingGuest ? 'Edit Guest' : 'Add Guest'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <textarea
                placeholder="Address"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
                rows="2"
              />
              <input
                type="number"
                placeholder="Family Members Count"
                required
                min="1"
                value={formData.familyMembers}
                onChange={(e) => setFormData({ ...formData, familyMembers: parseInt(e.target.value) })}
                className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
              >
                <option value="Not Invited">Not Invited</option>
                <option value="Invited">Invited</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Not Coming">Not Coming</option>
              </select>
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

export default Guests;