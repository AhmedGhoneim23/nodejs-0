const express = require("express");
const { authenticateToken  } = require('../middlewares/authenticateToken ')
const allowedTo = require("../middlewares/allowedTo");
const courseController = require("../controllers/courses.controller");
const { validationSchema } = require("../middlewares/validationSchema");
const userRole = require("../utils/userRole");

const coursesRouter = express.Router();

coursesRouter
  .route("/")
  .get(courseController.getCourses)
  .post(courseController.addCourse);

coursesRouter
  .route("/:id")
  .get(courseController.getCourse)
  .patch(validationSchema(), courseController.updateCourse)
  .delete(authenticateToken, allowedTo(userRole.ADMIN, userRole.MANAGER) , courseController.deleteCourse);

module.exports = { coursesRouter };
