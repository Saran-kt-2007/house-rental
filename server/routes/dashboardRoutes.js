const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");

// Removed authMiddleware so dashboard stats can load publicly
router.get("/stats", dashboardController.getStats);

module.exports = router;
