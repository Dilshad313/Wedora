const express = require('express');
const {
  getGuests,
  getGuestById,
  createGuest,
  updateGuest,
  deleteGuest,
  updateGuestStatus,
} = require('../controllers/guestController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getGuests).post(protect, createGuest);
router.route('/:id').get(protect, getGuestById).put(protect, updateGuest).delete(protect, deleteGuest);
router.put('/:id/status', protect, updateGuestStatus);

module.exports = router;