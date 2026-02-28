const EVModels = require("../models/EVmodel");

exports.getModels = async (req, res) => {
  try {
    // OPTIMIZE: add pagination
    const evs = await EVModels.find();
    res.status(200).json({
      message: "list of ev models",
      data: evs,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
  }
};

exports.setModels = async (req, res) => {
  try {
    // TODO: find and verify the manufacturer if it exist or not
    const model = await EVModels.create(req.body);
    res.status(201).json({
      message: "Model added",
      data: model,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
  }
};
exports.getModelsById = async (req, res) => {};
exports.updateModelsById = async (req, res) => {};
exports.deleteModelsById = async (req, res) => {};
