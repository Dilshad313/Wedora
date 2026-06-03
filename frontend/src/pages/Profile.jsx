import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiCamera, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../services/api';
import { getWeddingDetails, updateWeddingDetails, uploadPhoto } from '../services/auth';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [wedding, setWedding] = useState({
    brideName: '',
    groomName: '',
    weddingDate: '',
    weddingTime: '',
    venue: '',
    contactNumber: '',
    description: '',
  });
  const [bridePhoto, setBridePhoto] = useState('');
  const [groomPhoto, setGroomPhoto] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadWedding();
  }, []);

  const loadWedding = async () => {
    try {
      const data = await getWeddingDetails();
      if (data) {
        setWedding({
          brideName: data.brideName || '',
          groomName: data.groomName || '',
          weddingDate: data.weddingDate ? data.weddingDate.split('T')[0] : '',
          weddingTime: data.weddingTime || '',
          venue: data.venue || '',
          contactNumber: data.contactNumber || '',
          description: data.description || '',
        });
        setBridePhoto(data.bridePhoto || '');
        setGroomPhoto(data.groomPhoto || '');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleWeddingSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateWeddingDetails(wedding);
      toast.success('Wedding details updated');
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const handlePhotoUpload = async (file, type) => {
    if (!file) return;
    setUploading(true);
    try {
      const result = await uploadPhoto(file, type);
      if (type === 'bride') {
        setBridePhoto(result.photoUrl);
      } else {
        setGroomPhoto(result.photoUrl);
      }
      toast.success(`${type} photo updated`);
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-playfair font-bold">Profile & Wedding Details</h1>

      {/* User Info */}
      <div className="glassmorphism rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FiUser /> Account Information</h2>
        <div className="space-y-3">
          <div><label className="text-gray-500">Name</label><p className="font-medium">{user?.name}</p></div>
          <div><label className="text-gray-500">Email</label><p className="font-medium">{user?.email}</p></div>
        </div>
      </div>

      {/* Wedding Details Form */}
      <form onSubmit={handleWeddingSubmit} className="glassmorphism rounded-xl p-6 space-y-6">
        <h2 className="text-xl font-semibold">Wedding Details</h2>

        {/* Bride & Groom Photos */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-2">
              <img
                src={bridePhoto || 'https://via.placeholder.com/128?text=Bride'}
                alt="Bride"
                className="w-full h-full rounded-full object-cover border-4 border-primary-300"
              />
              <label className="absolute bottom-0 right-0 p-2 bg-primary-500 rounded-full cursor-pointer">
                <FiCamera className="text-white" size={16} />
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handlePhotoUpload(e.target.files[0], 'bride')} />
              </label>
            </div>
            <p className="font-medium">Bride Photo</p>
          </div>
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-2">
              <img
                src={groomPhoto || 'https://via.placeholder.com/128?text=Groom'}
                alt="Groom"
                className="w-full h-full rounded-full object-cover border-4 border-primary-300"
              />
              <label className="absolute bottom-0 right-0 p-2 bg-primary-500 rounded-full cursor-pointer">
                <FiCamera className="text-white" size={16} />
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handlePhotoUpload(e.target.files[0], 'groom')} />
              </label>
            </div>
            <p className="font-medium">Groom Photo</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Bride Name"
            required
            value={wedding.brideName}
            onChange={(e) => setWedding({ ...wedding, brideName: e.target.value })}
            className="p-3 rounded-lg border dark:border-gray-600"
          />
          <input
            type="text"
            placeholder="Groom Name"
            required
            value={wedding.groomName}
            onChange={(e) => setWedding({ ...wedding, groomName: e.target.value })}
            className="p-3 rounded-lg border"
          />
          <input
            type="date"
            required
            value={wedding.weddingDate}
            onChange={(e) => setWedding({ ...wedding, weddingDate: e.target.value })}
            className="p-3 rounded-lg border"
          />
          <input
            type="time"
            required
            value={wedding.weddingTime}
            onChange={(e) => setWedding({ ...wedding, weddingTime: e.target.value })}
            className="p-3 rounded-lg border"
          />
          <input
            type="text"
            placeholder="Venue"
            required
            value={wedding.venue}
            onChange={(e) => setWedding({ ...wedding, venue: e.target.value })}
            className="p-3 rounded-lg border md:col-span-2"
          />
          <input
            type="tel"
            placeholder="Contact Number"
            required
            value={wedding.contactNumber}
            onChange={(e) => setWedding({ ...wedding, contactNumber: e.target.value })}
            className="p-3 rounded-lg border"
          />
          <textarea
            placeholder="Wedding Description"
            rows="3"
            value={wedding.description}
            onChange={(e) => setWedding({ ...wedding, description: e.target.value })}
            className="p-3 rounded-lg border md:col-span-2"
          />
        </div>

        <button type="submit" className="flex items-center gap-2 px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600">
          <FiSave /> Save Wedding Details
        </button>
      </form>
    </div>
  );
};

export default Profile;