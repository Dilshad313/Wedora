const mongoose = require('mongoose');

const guestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    familyMembers: {
      type: Number,
      required: true,
      default: 1,
    },
    status: {
      type: String,
      enum: ['Not Invited', 'Invited', 'Confirmed', 'Not Coming'],
      default: 'Not Invited',
    },
    invitedDate: {
      type: Date,
    },
    invitationNotes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Guest', guestSchema);