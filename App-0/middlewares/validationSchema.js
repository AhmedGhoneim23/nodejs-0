const { body } = require("express-validator");

const validationSchema = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("you fill the filed")
      .isLength({ min: 2 })
      .withMessage("hhhhhhhhhhhhh"),
  ];
};

module.exports = {
  validationSchema,
};
