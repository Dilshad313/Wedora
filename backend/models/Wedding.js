const mongoose = require('mongoose');

const weddingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    brideName: {
      type: String,
      required: true,
    },
    groomName: {
      type: String,
      required: true,
    },
    bridePhoto: {
      type: String,
      default: '',
    },
    groomPhoto: {
      type: String,
      default: '',
    },
    weddingDate: {
      type: Date,
      required: true,
    },
    weddingTime: {
      type: String,
      required: true,
    },
    venue: {
      type: String,
      required: true,
    },
    contactNumber: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Wedding', weddingSchema);