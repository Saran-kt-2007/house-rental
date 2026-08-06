const { mongoose } = require('../config/db');

const activitySchema = new mongoose.Schema({
  action: { type: String, required: true },
  description: { type: String },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Static: get recent activity
activitySchema.statics.getRecent = function () {
  return this.find().sort({ createdAt: -1 }).limit(50);
};

module.exports = mongoose.model('Activity', activitySchema);
