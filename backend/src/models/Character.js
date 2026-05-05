const mongoose = require('mongoose');

const characterSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: { type: String, required: true },
    race: { type: String, required: true },
    characterClass: { type: String, required: true },
    level: { type: Number, default: 1 },
    background: { type: String, default: 'Adventurer' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Character', characterSchema);
