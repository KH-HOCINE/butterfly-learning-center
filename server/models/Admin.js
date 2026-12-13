const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    default: 'admin',
    unique: true
  },
  // Hash bcrypt : le mot de passe en clair n'est jamais stocké
  passwordHash: {
    type: String,
    required: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Admin', adminSchema);