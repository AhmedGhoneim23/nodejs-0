const { validationResult } = require("express-validator");
let { courses } = require("../data");

const getCourses = (req, res) => {
  res.json(courses);
};

const addCourse = (req, res) => {
  courses.push({ id: courses.length + 1, ...req.body });
  res.json({ message: "success" }).status(201);
};

const getCourse = (req, res) => {
  const { id } = req.params;
  const course = courses.find((el) => el.id === Number(id));
  res.json(course);
};

const updateCourse = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const id = +req.params.id;
  let theCourse = courses.find((el) => el.id === id);
  theCourse = { ...theCourse, ...req.body };
  console.log(theCourse);
  res.json(courses);
};

const deleteCourse = (req, res) => {
  const { id } = req.params;
  courses = courses.filter((el) => el.id !== Number(id));
  res.json(courses);
};

module.exports = {
  getCourses,
  addCourse,
  getCourse,
  updateCourse,
  deleteCourse,
};
