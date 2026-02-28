const express = require("express");
const router = express.Router();

const { isAdmin } = require("../middlewares/isAdmin");

const {
  getModels,
  setModels,
  getModelsById,
  deleteModelsById,
  updateModelsById,
} = require("../controllers/EVmodelController");

router.get("/", isAdmin, getModels);
router.post("/", isAdmin, setModels);
router.get("/:id", isAdmin, getModelsById);
router.put("/:id", isAdmin, updateModelsById);
router.delete("/:id", isAdmin, deleteModelsById);

module.exports = router;
