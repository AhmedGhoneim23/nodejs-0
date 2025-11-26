const { validationResult } = require("express-validator");
const Course = require("../models/course.model");
const httpStatusText = require("../utils/httpStatusText");
const asyncWrapper = require("../middlewares/asyncWrapper");
const appError = require("../utils/appError");


const getCourses = asyncWrapper(async (req, res) => {
  
  let courses = await Course.find({}, {'__v':false});
  
  res.status(200).json({ status: httpStatusText.success, data: { courses } });

});


const getCourse = asyncWrapper( async (req, res, next) => {
  const { id } = req.params;
  const course = await Course.findById(id);
  
  if (!course) {
    // return res.status(404).json({ status: httpStatusText.fail, data: null });

    // const error = new Error();
    // error.message = "not found course";
    // error.statusCode = 404;

    const error = appError.create("not found course",httpStatusText.fail, 404 )

    return next(error)    // throw the error to global error handler in app.js

  }
  
  return res.status(200).json({ status: httpStatusText.success, data: { course } });
  // try {
  // } catch (e) {
  //   return res
  //     .status(400)
  //     .json({ status: httpStatusText.error, message: e.message });
  // }
});
  



const addCourse = async (req, res) => {
  const newCourse = new Course(req.body);
  await newCourse.save();

  res.status(201).json({ status: httpStatusText.success, data: newCourse });

};


const updateCourse = asyncWrapper( async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ status: httpStatusText.error, message: errors.array() });
  }
  const { id } = req.params;
  const updatedCourse = await Course.findByIdAndUpdate(id, req.body, {new: true});
  res.json({ status: httpStatusText.success, data: { updatedCourse } });
});

const deleteCourse = asyncWrapper( async (req, res) => {
  const { id } = req.params;
  await Course.findByIdAndDelete(id);
  res.json({status : "success", data : null});
});

module.exports = {
  getCourses,
  addCourse,
  getCourse,
  updateCourse,
  deleteCourse,
};
