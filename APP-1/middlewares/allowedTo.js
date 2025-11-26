const appError = require("../utils/appError");
const  httpStatusText = require("../utils/httpStatusText");

const allowedTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.currentUser.role)) {
      const error = appError.create("You are not allowed to do this", httpStatusText.error, 401);
      return next(error);
    }
    next();
  };
};

module.exports = allowedTo;
