const mongoose = require("mongoose");

const riskSchema = new mongoose.Schema({
  income: Number,
  expenses: Number,
  emi: Number,
  savings: Number,
  oop: Number,
  riskScore: Number,
  riskLevel: String,

  // ✅ ADD HERE (INSIDE SCHEMA)
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Risk", riskSchema);