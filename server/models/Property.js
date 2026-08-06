const { mongoose } = require('../config/db');

const propertySchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  type: { type: String, required: true },
  location: { type: String },
  city: { type: String },
  address: { type: String },
  price_per_day: { type: Number, required: true },
  price_per_month: { type: Number },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  area_sqft: { type: Number },
  amenities: { type: String },
  image_url: { type: String },
  description: { type: String },
  is_available: { type: Boolean, default: true },
  status: { type: String, default: 'approved' },
}, { timestamps: true });

// Static: get all properties with optional category filter and search
propertySchema.statics.getAll = function (category, showAll = false, search = "") {
  const filter = {};
  if (!showAll) filter.is_available = true;
  if (category && category !== 'all') {
    filter.$or = [{ category }, { type: category }];
  }
  if (search) {
    const searchFilter = [
      { name: new RegExp(search, 'i') },
      { title: new RegExp(search, 'i') }
    ];
    if (filter.$or) {
      // Combine category and search filters
      filter.$and = [{ $or: filter.$or }, { $or: searchFilter }];
      delete filter.$or;
    } else {
      filter.$or = searchFilter;
    }
  }
  return this.find(filter).sort({ _id: -1 });
};

// Static: get single property by ID
propertySchema.statics.getById = function (id) {
  return this.findById(id);
};

// Static: create a new property
propertySchema.statics.createProperty = function (data) {
  const prop = new this({
    name: data.name || data.title,
    title: data.title || data.name,
    category: data.category || data.type || 'Apartment',
    type: data.type || data.category || 'Apartment',
    price_per_day: data.price_per_day || Math.round((data.price_per_month || 3000) / 30),
    price_per_month: data.price_per_month,
    bedrooms: data.bedrooms || 3,
    bathrooms: data.bathrooms || 2,
    area_sqft: data.area_sqft || 1800,
    location: data.location || data.city || 'Unknown',
    city: data.city,
    address: data.address,
    amenities: data.amenities,
    image_url: data.image_url || 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    description: data.description || 'Beautiful rental property with premium amenities.',
    is_available: data.is_available !== undefined ? data.is_available : true,
    status: data.status || 'approved',
  });
  return prop.save();
};

// Static: remove a property by ID
propertySchema.statics.removeProperty = function (id) {
  return this.findByIdAndDelete(id).then(doc => !!doc);
};

module.exports = mongoose.model('Property', propertySchema);
