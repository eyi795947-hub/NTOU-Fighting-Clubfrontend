const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  game: {
    type: String,
    required: true
  },

  date: {
    type: String,
    required: true
  },

  time: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  maxPlayers: {
    type: Number,
    required: true
  },

  description: {
    type: String
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

module.exports = mongoose.model("Match", matchSchema);