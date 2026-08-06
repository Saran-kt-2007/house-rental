const express = require("express");
const router = express.Router();
const propertyController = require("../controllers/propertyController");

router.get("/", propertyController.getAll);
router.get("/:id", propertyController.getOne);
router.post("/", propertyController.addProperty);
router.delete("/:id", propertyController.removeProperty);

module.exports = router;
