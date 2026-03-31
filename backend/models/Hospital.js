const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema({
  name: String,
  location: String,
  type: String,
  treatment: String,
  cost: Number
});

module.exports = mongoose.model("Hospital", hospitalSchema);