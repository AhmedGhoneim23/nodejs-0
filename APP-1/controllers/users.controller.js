const User = require("../models/user.model");
const { success, fail } = require("../utils/httpStatusText");
const asyncWrapper = require("../middlewares/asyncWrapper");
const appError = require("../utils/appError");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const generateJWT = require("../utils/generateJWT");


const getAllUsers = asyncWrapper(async (req, res) => {
  const users = await User.find();
  res.status(200).json({ status: success, data: { users } });
});


const register = asyncWrapper(async (req, res, next) => {
  const { firstName, lastName, email, password, role, avatar } = req.body;

  const oldUser = await User.findOne({ email: email});

  if(oldUser) {
      const error = appError.create('user already exists', fail, 400)
      return next(error);
  }

  const hashedPassword = await bcrypt.hash(password, 10);



  const newUser = new User({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    role,
    avatar:req.file.filename
  });

  const token = generateJWT({email: email, id: newUser._id, role: newUser.role})
  newUser.token = token

    await newUser.save();



    res.status(201).json({status: success, data: {user: newUser}})

});




const login = async (req, res) => {
  const {email, password} = req.body;
  if(!email || !password){
    return res.json({message:'Email and password are required'})
  }
  const user = await User.findOne({email:email})
  if(!user){
    return res.json({message:'User not found'})
  }
  const match = await bcrypt.compare(password, user.password)

  if(!match){
    return res.json({message:'Invalid password'})
  }

  const token = generateJWT({email: email, id: user._id, role: user.role})
  res.json({ token });
};

module.exports = {
  getAllUsers,
  register,
  login,
};
