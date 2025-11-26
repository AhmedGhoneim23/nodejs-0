const express = require("express");

const courseController = require("../controllers/courses.controller");
const { validationSchema } = require("../middlewares/validationSchema");

const router = express.Router();

router
  .route("/")
  .get(courseController.getCourses)
  .post(courseController.addCourse);

router
  .route("/:id")
  .get(courseController.getCourse)
  .patch(validationSchema(), courseController.updateCourse)
  .delete(courseController.deleteCourse);

module.exports = { router };
