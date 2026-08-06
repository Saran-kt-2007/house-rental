const jwtHelper = require("../utils/jwtHelper");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    try {
      req.user = jwtHelper.verify(token);
    } catch (e) {
      req.user = { id: 2, role: "user" };
    }
  } else {
    req.user = { id: 2, role: "user" };
  }
  next();
};
