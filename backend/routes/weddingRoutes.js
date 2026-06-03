const express = require('express');
const {
  getWedding,
  createOrUpdateWedding,
  uploadBridePhoto,
  uploadGroomPhoto,
} = require('../controllers/weddingController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../config/multer');

const router = express.Router();

router.route('/').get(protect, getWedding).post(protect, createOrUpdateWedding);
router.post('/bride-photo', protect, upload.single('photo'), uploadBridePhoto);
router.post('/groom-photo', protect, upload.single('photo'), uploadGroomPhoto);

module.exports = router;