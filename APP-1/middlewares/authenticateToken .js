const jwt = require('jsonwebtoken')
const appError = require('../utils/appError')
const httpStatusText = require('../utils/httpStatusText')

const authenticateToken  = (req, res, next) => {
  const authHeader = req.headers['Authorization'] || req.headers['authorization']

  if(!authHeader){
    const error = appError.create('Authorization header is required', httpStatusText.error, 401) 
    return next(error)
  }

  const token = authHeader.split(' ')[1]

  if(!token){
    const error = appError.create('Token is required', httpStatusText.error, 401) 
    return next(error)
  }

  jwt.verify(token,process.env.JWT_SECRET_KEY, (err, user) => {
     if (err) {
      const error = appError.create('Invalid token', httpStatusText.error, 403) 
    return next(error)
    }
    req.currentUser = user;          // Attach user data to the request
    next();
  })
}

module.exports = {authenticateToken }