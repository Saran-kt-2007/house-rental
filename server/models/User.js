const { mongoose } = require('../config/db');
const hashHelper = require('../utils/hashHelper');

const userSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  role: { type: String, enum: ['user', 'admin', 'landlord'], default: 'user' },
}, { timestamps: true });

// Static: find user by email
userSchema.statics.findByEmail = function (email) {
  return this.findOne({ email });
};

// Static: get single user by ID (exclude password)
userSchema.statics.getById = function (id) {
  return this.findById(id).select('-password');
};

// Static: get all users (exclude password)
userSchema.statics.getAll = function () {
  return this.find({ role: { $ne: 'admin' } }).select('-password').sort({ createdAt: -1 });
};

// Static: create a new user
userSchema.statics.createUser = async function (data) {
  const passwordHash = await hashHelper.hash(data.password || 'password123');
  const user = new this({
    full_name: data.full_name || data.name,
    email: data.email,
    password: passwordHash,
    phone: data.phone,
    role: data.role || 'user',
  });
  const saved = await user.save();
  // Return without password
  const obj = saved.toObject();
  delete obj.password;
  return obj;
};

// Static: update a user
userSchema.statics.updateUser = async function (id, data) {
  const updates = {};
  if (data.full_name || data.name) updates.full_name = data.full_name || data.name;
  if (data.email) updates.email = data.email;
  if (data.phone) updates.phone = data.phone;
  if (data.role) updates.role = data.role;
  if (data.password) updates.password = await hashHelper.hash(data.password);

  if (Object.keys(updates).length === 0) return this.getById(id);

  return this.findByIdAndUpdate(id, updates, { new: true }).select('-password');
};

// Static: remove a user
userSchema.statics.removeUser = function (id) {
  return this.findByIdAndDelete(id).then(doc => !!doc);
};

module.exports = mongoose.model('User', userSchema);
