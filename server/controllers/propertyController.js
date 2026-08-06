const Property = require("../models/Property");
const responseHelper = require("../utils/responseHelper");

exports.getAll = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const showAll = req.user && req.user.role === "admin";
    const properties = await Property.getAll(category, showAll, search);
    responseHelper.success(res, 200, properties);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const property = await Property.getById(req.params.id);
    if (!property) return responseHelper.error(res, 404, "Property not found");
    responseHelper.success(res, 200, property);
  } catch (err) {
    next(err);
  }
};

exports.addProperty = async (req, res, next) => {
  try {
    const { name, title } = req.body;
    if (!name && !title) {
      return responseHelper.error(res, 400, "Property title or name is required");
    }
    const property = await Property.createProperty(req.body);
    responseHelper.success(res, 201, property);
  } catch (err) {
    next(err);
  }
};

exports.removeProperty = async (req, res, next) => {
  try {
    const success = await Property.removeProperty(req.params.id);
    if (!success) return responseHelper.error(res, 404, "Property not found");
    responseHelper.success(res, 200, { message: "Property removed successfully" });
  } catch (err) {
    next(err);
  }
};
