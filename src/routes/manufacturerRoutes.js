const express = require("express");
const router = express.Router();
const {
  getManufacturers,
  setManufacturers,
  getManufacturersById,
  updateManufacturersById,
  deactivateManufacturersById,
} = require("../controllers/ManufacturerController");

const { isAdmin } = require("../middlewares/isAdmin");

router.get("/",isAdmin, getManufacturers);
router.post("/",isAdmin, setManufacturers);
router.get("/:id",isAdmin, getManufacturersById);
router.put("/:id",isAdmin, updateManufacturersById);
router.patch("/:id/deactivate",isAdmin, deactivateManufacturersById);

module.exports = router;
