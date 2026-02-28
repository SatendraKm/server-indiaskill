const mongoose = require("mongoose");
const Manufacturer = require("./Manufacturer");

const EVmodel = new mongoose.Schema({
  name: {
    type: String,
  },
  manufacturerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Manufacturer,
  },
  category: {
    type: String,
    enum: ["two-wheeler", "three-wheeler", "four-wheeler", "bus"],
  },
  rangeKm: {
    type: Number,
  },
  fastCharginMinuets: {
    type: Number,
  },
  subsidyEligible: {
    type: Boolean,
    default: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("EVmodel", EVmodel);
