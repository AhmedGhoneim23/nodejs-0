const express = require("express");
const app = express();
const http = require("http");
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

const { join } = require("path");

app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

io.on("connection", (socket) => {

  console.log('a user connected with socket id', socket.id)

  socket.on("chat message", (msg) => {
    socket.broadcast.emit("chat message", msg);
  });
  socket.on("typing", () => {
    socket.broadcast.emit("someone is typing");
  });
  socket.on("stop typing", () => {
    socket.broadcast.emit("there is nobody typing");
  });

  socket.on("disconnect", () => {
    console.log("left the chat with socket id", socket.id);
  });
});

server.listen(3000, () => {
  console.log("I am here");
});
