const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    userId: { type: String, required: true, unique: true },
    password: { type: String } // Optional: for authentication purposes
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('User', UserSchema);
