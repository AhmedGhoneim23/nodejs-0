const express = require('express')
const { getAllUsers, login, register } = require('../controllers/users.controller')
const { authenticateToken  } = require('../middlewares/authenticateToken ')
const upload = require('../middlewares/multerHandler')

const usersRouter = express.Router()

usersRouter.route('/').get(authenticateToken , getAllUsers)
usersRouter.route('/register').post(upload.single('avatar'),register)
usersRouter.route('/login').post(login)

module.exports = { usersRouter }