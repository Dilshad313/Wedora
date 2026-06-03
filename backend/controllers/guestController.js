const Guest = require('../models/Guest');

const getGuests = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || '';
  const status = req.query.status || '';

  const skip = (page - 1) * limit;

  let query = { user: req.user._id };

  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }
  if (status) {
    query.status = status;
  }

  const guests = await Guest.find(query).skip(skip).limit(limit).sort({ createdAt: -1 });
  const total = await Guest.countDocuments(query);

  res.json({
    guests,
    total,
    page,
    pages: Math.ceil(total / limit),
  });
};

const getGuestById = async (req, res) => {
  const guest = await Guest.findById(req.params.id);
  if (guest && guest.user.toString() === req.user._id.toString()) {
    res.json(guest);
  } else {
    res.status(404).json({ message: 'Guest not found' });
  }
};

const createGuest = async (req, res) => {
  const { name, phone, address, familyMembers, status } = req.body;

  const guest = await Guest.create({
    user: req.user._id,
    name,
    phone,
    address,
    familyMembers,
    status,
  });

  res.status(201).json(guest);
};

const updateGuest = async (req, res) => {
  const guest = await Guest.findById(req.params.id);

  if (guest && guest.user.toString() === req.user._id.toString()) {
    guest.name = req.body.name || guest.name;
    guest.phone = req.body.phone || guest.phone;
    guest.address = req.body.address || guest.address;
    guest.familyMembers = req.body.familyMembers || guest.familyMembers;
    guest.status = req.body.status || guest.status;
    guest.invitationNotes = req.body.invitationNotes || guest.invitationNotes;

    if (req.body.status === 'Invited' && guest.status !== 'Invited') {
      guest.invitedDate = new Date();
    }

    const updatedGuest = await guest.save();
    res.json(updatedGuest);
  } else {
    res.status(404).json({ message: 'Guest not found' });
  }
};

const deleteGuest = async (req, res) => {
  const guest = await Guest.findById(req.params.id);

  if (guest && guest.user.toString() === req.user._id.toString()) {
    await guest.deleteOne();
    res.json({ message: 'Guest removed' });
  } else {
    res.status(404).json({ message: 'Guest not found' });
  }
};

const updateGuestStatus = async (req, res) => {
  const guest = await Guest.findById(req.params.id);

  if (guest && guest.user.toString() === req.user._id.toString()) {
    guest.status = req.body.status;
    if (req.body.status === 'Invited' && guest.status !== 'Invited') {
      guest.invitedDate = new Date();
    }
    const updatedGuest = await guest.save();
    res.json(updatedGuest);
  } else {
    res.status(404).json({ message: 'Guest not found' });
  }
};

module.exports = {
  getGuests,
  getGuestById,
  createGuest,
  updateGuest,
  deleteGuest,
  updateGuestStatus,
};