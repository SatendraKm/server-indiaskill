const Manufacturer = require("../models/Manufacturer");

exports.getManufacturers = async (req, res) => {
  try {
    const manf = await Manufacturer.find();
    res.status(200).json({
      message: "list of ev manufacturer",
      data: manf,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
  }
};
exports.setManufacturers = async (req, res) => {
  try {
    const model = await Manufacturer.create(req.body);
    res.status(201).json({
      message: "manufacturer added",
      data: model,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
  }
};
exports.getManufacturersById = async (req, res) => {
  try {
    const { id } = req.params;
    const manf = await Manufacturer.findById(id);
    res.status(200).json({
      message: "found the manufacturer by id",
      data: manf,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
  }
};
exports.updateManufacturersById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = { _id: id };
    const manf = await Manufacturer.findOneAndUpdate(query, req.body);
    res.status(201).json({
      message: "manf updated succerssfully",
      manf: manf,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
    console.log(error);
  }
};
exports.deactivateManufacturersById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = { _id: id, active: true };
    const manf = await Manufacturer.findOneAndUpdate(query, { active: false });
    res.status(201).json({
      message: "manf deactivated succerssfully",
      manf: manf,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
    console.log(error);
  }
};
