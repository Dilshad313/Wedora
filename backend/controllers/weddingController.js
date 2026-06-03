const Wedding = require('../models/Wedding');
const cloudinary = require('../config/cloudinary');

const getWedding = async (req, res) => {
  const wedding = await Wedding.findOne({ user: req.user._id });
  if (wedding) {
    res.json(wedding);
  } else {
    res.json(null);
  }
};

const createOrUpdateWedding = async (req, res) => {
  const { brideName, groomName, weddingDate, weddingTime, venue, contactNumber, description } = req.body;

  let wedding = await Wedding.findOne({ user: req.user._id });

  if (wedding) {
    wedding.brideName = brideName || wedding.brideName;
    wedding.groomName = groomName || wedding.groomName;
    wedding.weddingDate = weddingDate || wedding.weddingDate;
    wedding.weddingTime = weddingTime || wedding.weddingTime;
    wedding.venue = venue || wedding.venue;
    wedding.contactNumber = contactNumber || wedding.contactNumber;
    wedding.description = description || wedding.description;

    const updatedWedding = await wedding.save();
    res.json(updatedWedding);
  } else {
    wedding = await Wedding.create({
      user: req.user._id,
      brideName,
      groomName,
      weddingDate,
      weddingTime,
      venue,
      contactNumber,
      description,
    });
    res.status(201).json(wedding);
  }
};

const uploadBridePhoto = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'weddingtrack/bride',
    });
    const wedding = await Wedding.findOne({ user: req.user._id });
    if (wedding) {
      wedding.bridePhoto = result.secure_url;
      await wedding.save();
    }
    res.json({ photoUrl: result.secure_url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const uploadGroomPhoto = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'weddingtrack/groom',
    });
    const wedding = await Wedding.findOne({ user: req.user._id });
    if (wedding) {
      wedding.groomPhoto = result.secure_url;
      await wedding.save();
    }
    res.json({ photoUrl: result.secure_url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWedding,
  createOrUpdateWedding,
  uploadBridePhoto,
  uploadGroomPhoto,
};