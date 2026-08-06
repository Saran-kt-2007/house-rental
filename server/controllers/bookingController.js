const Booking = require("../models/Booking");
const Property = require("../models/Property");
const responseHelper = require("../utils/responseHelper");

exports.create = async (req, res, next) => {
  try {
    const { property_id, vehicle_id, start_date, pickup_datetime, end_date, return_datetime, payment_method } = req.body;

    const propId = property_id || vehicle_id;
    const start = start_date || pickup_datetime;
    const end = end_date || return_datetime;

    if (!propId || !start || !end || !payment_method) {
      return responseHelper.error(res, 400, "All fields (property, stay dates, payment method) are required");
    }

    const property = await Property.getById(propId);
    if (!property) return responseHelper.error(res, 404, "Property not found");

    const startDateObj = new Date(start);
    const endDateObj = new Date(end);
    if (endDateObj <= startDateObj) return responseHelper.error(res, 400, "Check-out date must be after check-in date");

    const days = Math.max(1, Math.ceil((endDateObj - startDateObj) / (1000 * 60 * 60 * 24)));
    const pricePerDay = property.price_per_day || (property.price_per_month ? property.price_per_month / 30 : 100);
    const total = days * Number(pricePerDay);

    const booking = await Booking.createBooking({
      user_id: req.user ? req.user.id : null,
      property_id: propId,
      start_date: start,
      end_date: end,
      total_price: total,
      payment_method,
    });

    responseHelper.success(res, 201, booking);
  } catch (err) {
    next(err);
  }
};

exports.myBookings = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const bookings = await Booking.findByUser(userId);
    responseHelper.success(res, 200, bookings);
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const bookings = await Booking.getAll();
    responseHelper.success(res, 200, bookings);
  } catch (err) {
    next(err);
  }
};

exports.cancel = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const success = await Booking.cancelBooking(req.params.id, userId);
    if (!success) return responseHelper.error(res, 404, "Booking not found or unauthorized");
    responseHelper.success(res, 200, { message: "Booking cancelled" });
  } catch (err) {
    next(err);
  }
};
