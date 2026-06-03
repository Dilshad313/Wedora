const express = require('express');
const {
  getGalleryImages,
  uploadImage,
  deleteImage,
} = require('../controllers/galleryController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../config/multer');

const router = express.Router();

router.route('/').get(protect, getGalleryImages).post(protect, upload.single('image'), uploadImage);
router.delete('/:id', protect, deleteImage);

module.exports = router;