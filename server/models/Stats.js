const Property = require('./Property');
const Booking = require('./Booking');
const User = require('./User');

exports.fetch = async () => {
  try {
    const totalProperties = await Property.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalUsers = await User.countDocuments({ role: { $ne: 'admin' } });

    const revenueResult = await Booking.aggregate([
      { $group: { _id: null, total: { $sum: '$total_price' } } }
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    const activeRentals = await Booking.countDocuments({ status: 'confirmed' });

    return {
      total_properties: totalProperties,
      total_bookings: totalBookings,
      total_users: totalUsers,
      total_revenue: totalRevenue,
      active_rentals: activeRentals
    };
  } catch (err) {
    return {
      total_properties: 0,
      total_bookings: 0,
      total_users: 0,
      total_revenue: 0,
      active_rentals: 0
    };
  }
};
