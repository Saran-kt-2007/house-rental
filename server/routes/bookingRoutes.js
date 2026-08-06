const express = require("express");
const router  = express.Router();
const bookingController = require("../controllers/bookingController");
const optionalAuth = require("../middleware/optionalAuth");

// Route definitions supporting all frontend page aliases
router.post("/",            optionalAuth, bookingController.create);
router.get("/",             optionalAuth, bookingController.getAll);
router.get("/my",           optionalAuth, bookingController.myBookings);
router.get("/my-bookings",  optionalAuth, bookingController.myBookings);
router.get("/all",          optionalAuth, bookingController.getAll);
router.patch("/:id/cancel", optionalAuth, bookingController.cancel);
router.delete("/:id",       optionalAuth, bookingController.cancel);

module.exports = router;
