import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../services/api';

const Invitations = () => {
  const [guests, setGuests] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadGuests();
  }, []);

  const loadGuests = async () => {
    try {
      const { data } = await api.get('/guests?limit=1000');
      setGuests(data.guests);
    } catch (error) {
      toast.error('Failed to load guests');
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/guests/${id}/status`, { status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
      loadGuests();
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const filteredGuests = guests.filter(g => 
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Confirmed': return <FiCheckCircle className="text-green-500" />;
      case 'Invited': return <FiSend className="text-blue-500" />;
      case 'Not Coming': return <FiXCircle className="text-red-500" />;
      default: return <FiClock className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-playfair font-bold">Invitation Tracking</h1>
      
      <div className="relative max-w-md">
        <input
          type="text"
          placeholder="Search guest..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-800 pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredGuests.map((guest, idx) => (
          <motion.div
            key={guest._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.03 }}
            className="glassmorphism rounded-xl p-4"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-3">
                {getStatusIcon(guest.status)}
                <div>
                  <h3 className="font-semibold text-lg">{guest.name}</h3>
                  <p className="text-sm text-gray-500">
                    Family Members: {guest.familyMembers} | 
                    Invited: {guest.invitedDate ? new Date(guest.invitedDate).toLocaleDateString() : 'Not yet'}
                  </p>
                  {guest.invitationNotes && (
                    <p className="text-xs text-gray-400 mt-1">Notes: {guest.invitationNotes}</p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateStatus(guest._id, 'Invited')}
                  className={`px-3 py-1 rounded-lg text-sm ${guest.status === 'Invited' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
                >
                  Invited
                </button>
                <button
                  onClick={() => updateStatus(guest._id, 'Confirmed')}
                  className={`px-3 py-1 rounded-lg text-sm ${guest.status === 'Confirmed' ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
                >
                  Confirmed
                </button>
                <button
                  onClick={() => updateStatus(guest._id, 'Not Coming')}
                  className={`px-3 py-1 rounded-lg text-sm ${guest.status === 'Not Coming' ? 'bg-red-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
                >
                  Not Coming
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredGuests.length === 0 && (
        <div className="text-center py-12 text-gray-500">No guests found</div>
      )}
    </div>
  );
};

export default Invitations;