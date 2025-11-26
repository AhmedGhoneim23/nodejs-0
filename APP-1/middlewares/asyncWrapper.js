module.exports = (asyncFn) => {
  return (req, res, next) => {
    asyncFn(req, res, next).catch((e) => next(e));      // throw the error to global error handler in app.js
  }
}