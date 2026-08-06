const { mongoose } = require('../config/db');

const bookingSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  property_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
  start_date: { type: Date, required: true },
  end_date: { type: Date, required: true },
  total_price: { type: Number, required: true },
  payment_method: { type: String, default: 'UPI' },
  status: { type: String, default: 'confirmed' },
}, { timestamps: true });

const genRef = () =>
  "HH-" + Date.now().toString(36).toUpperCase().slice(-6);

// Static: create a booking
bookingSchema.statics.createBooking = async function (data) {
  const booking = new this({
    user_id: data.user_id,
    property_id: data.property_id,
    start_date: data.start_date,
    end_date: data.end_date,
    total_price: data.total_price,
    payment_method: data.payment_method || 'UPI',
    status: 'confirmed',
  });
  const saved = await booking.save();
  return this.getById(saved._id);
};

// Static: find booking by ID with populated property and user
bookingSchema.statics.getById = function (id) {
  return this.findById(id)
    .populate('property_id', 'name title category image_url location')
    .populate('user_id', 'full_name email');
};

// Static: find bookings by user
bookingSchema.statics.findByUser = function (userId) {
  return this.find({ user_id: userId })
    .populate('property_id', 'name title category image_url location')
    .sort({ createdAt: -1 });
};

// Static: get all bookings
bookingSchema.statics.getAll = function () {
  return this.find()
    .populate('property_id', 'name title category image_url location')
    .populate('user_id', 'full_name email')
    .sort({ createdAt: -1 });
};

// Static: cancel a booking
bookingSchema.statics.cancelBooking = function (id, userId) {
  return this.findOneAndUpdate(
    { _id: id, user_id: userId },
    { status: 'cancelled' },
    { new: true }
  ).then(doc => !!doc);
};

module.exports = mongoose.model('Booking', bookingSchema);
