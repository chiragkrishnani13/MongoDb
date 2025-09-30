const User = require('../models/userModel');

const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    // Duplicate key, validation etc. will be handled by error middleware
    next(err);
  }
};

// Get list (with simple pagination)
const getUsers = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 100);
    const skip = (page - 1) * limit;

    const users = await User.find().skip(skip).limit(limit).sort({ createdAt: -1 });
    const total = await User.countDocuments();
    res.json({ total, page, limit, data: users });
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) { res.status(404); throw new Error('User not found'); }
    res.json(user);
  } catch (err) { next(err); }
};

const updateUser = async (req, res, next) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) { res.status(404); throw new Error('User not found'); }
    res.json(updated);
  } catch (err) { next(err); }
};

const deleteUser = async (req, res, next) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) { res.status(404); throw new Error('User not found'); }
    res.json({ message: 'User deleted' });
  } catch (err) { next(err); }
};

module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };
