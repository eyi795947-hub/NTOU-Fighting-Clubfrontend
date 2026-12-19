const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  matchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Match"
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  content: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Comment", commentSchema);