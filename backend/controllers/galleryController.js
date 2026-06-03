const Gallery = require('../models/Gallery');
const cloudinary = require('../config/cloudinary');

const getGalleryImages = async (req, res) => {
  const category = req.query.category;
  let query = { user: req.user._id };
  if (category && category !== 'All') {
    query.category = category;
  }

  const images = await Gallery.find(query).sort({ createdAt: -1 });
  res.json(images);
};

const uploadImage = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'weddingtrack/gallery',
    });

    const image = await Gallery.create({
      user: req.user._id,
      imageUrl: result.secure_url,
      category: req.body.category,
      publicId: result.public_id,
    });

    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteImage = async (req, res) => {
  const image = await Gallery.findById(req.params.id);

  if (image && image.user.toString() === req.user._id.toString()) {
    await cloudinary.uploader.destroy(image.publicId);
    await image.deleteOne();
    res.json({ message: 'Image removed' });
  } else {
    res.status(404).json({ message: 'Image not found' });
  }
};

module.exports = {
  getGalleryImages,
  uploadImage,
  deleteImage,
};