const mongoose = require("mongoose");

const Manufacturer = new mongoose.Schema({
  name: {
    type: String,
  },
  country: {
    type: String,
  },
  website: {
    type: String,
  },
  supportEmail: {
    type: String,
  },
  active: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Manufacturer", Manufacturer);
