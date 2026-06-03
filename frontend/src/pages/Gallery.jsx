import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../services/api';

const categories = ['Engagement', 'Wedding', 'Family', 'Others'];

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showUpload, setShowUpload] = useState(false);
  const [uploadCategory, setUploadCategory] = useState('Wedding');
  const [uploadFile, setUploadFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadImages();
  }, [selectedCategory]);

  const loadImages = async () => {
    try {
      const params = selectedCategory !== 'All' ? { category: selectedCategory } : {};
      const { data } = await api.get('/gallery', { params });
      setImages(data);
    } catch (error) {
      toast.error('Failed to load images');
    }
  };

  const handleUpload = async () => {
    if (!uploadFile) {
      toast.error('Please select an image');
      return;
    }

    const formData = new FormData();
    formData.append('image', uploadFile);
    formData.append('category', uploadCategory);

    setUploading(true);
    try {
      await api.post('/gallery', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Image uploaded');
      setShowUpload(false);
      setUploadFile(null);
      loadImages();
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this image?')) {
      try {
        await api.delete(`/gallery/${id}`);
        toast.success('Image deleted');
        loadImages();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-playfair font-bold">Wedding Gallery</h1>
        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg"
        >
          <FiUpload /> Upload Image
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-2 rounded-full ${selectedCategory === 'All' ? 'bg-primary-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full ${selectedCategory === cat ? 'bg-primary-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, idx) => (
          <motion.div
            key={image._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="relative group rounded-xl overflow-hidden glassmorphism"
          >
            <img
              src={image.imageUrl}
              alt="Gallery"
              className="w-full h-48 object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between p-4">
              <span className="text-white text-sm bg-black/50 px-2 py-1 rounded">{image.category}</span>
              <button
                onClick={() => handleDelete(image._id)}
                className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600"
              >
                <FiTrash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {images.length === 0 && (
        <div className="text-center py-12 text-gray-500">No images yet. Upload your first photo!</div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Upload Image</h2>
              <button onClick={() => setShowUpload(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <FiX size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="w-full p-3 rounded-lg border"
              >
                {categories.map(cat => <option key={cat}>{cat}</option>)}
              </select>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setUploadFile(e.target.files[0])}
                className="w-full p-3 rounded-lg border"
              />
              {uploadFile && (
                <img src={URL.createObjectURL(uploadFile)} alt="Preview" className="w-full h-40 object-cover rounded-lg" />
              )}
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="w-full bg-primary-500 text-white py-3 rounded-lg disabled:opacity-50"
              >
                {uploading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Gallery;