// src/models/userModel.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name required'] },
  email: { type: String, required: [true, 'Email required'], unique: true, lowercase: true },
  age: { type: Number, min: 0 },
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
