const express = require("express");
const {router} = require("./routes/courses.route");


const app = express();



app.use(express.json())

app.use('/api/courses',router);





app.listen(5000, () => {
  console.log("I am here");
});
