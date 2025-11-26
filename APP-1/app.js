require('dotenv').config();
const express = require("express");
const path = require ('path')
const {coursesRouter} = require("./routes/courses.route");
const { usersRouter } = require('./routes/users.route');
const httpStatusText = require("./utils/httpStatusText");
const cors = require('cors');

const mongoose = require('mongoose');




const url = process.env.MONGO_URL


mongoose.connect(url).then(() => console.log('connected'))


const app = express();


app.use(cors())
app.use(express.json())

app.use('/api/courses', coursesRouter);
app.use('/api/users', usersRouter);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))


// golbal middleware for not found routes
app.all('/*splat', (req, res, next) => {
  res.status(404).json({ status: httpStatusText.error, message: 'this resource is not available' })
})

// global error handler
app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({status: error.statusText || httpStatusText.error, message: error.message, code: error.statusCode || 500, data: null});
})





app.listen(process.env.PORT || 5000, () => {
  console.log("I am here");
});
