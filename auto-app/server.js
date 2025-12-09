const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let availableDrivers = {};
let pendingRequests = [];

// When driver connects
io.on("connection", (socket) => {

  // Driver available
  socket.on("driverAvailable", (data) => {
    availableDrivers[socket.id] = {
      id: socket.id,
      name: data.name,
      lat: data.lat,
      lng: data.lng
    };

    io.emit("updateDrivers", Object.values(availableDrivers));
  });

  // Driver updates location manually
  socket.on("driverLocationUpdate", (data) => {
    if (availableDrivers[socket.id]) {
      availableDrivers[socket.id].lat = data.lat;
      availableDrivers[socket.id].lng = data.lng;

      io.emit("updateDrivers", Object.values(availableDrivers));
    }
  });

  // Student sends ride request
  socket.on("rideRequest", (data) => {
    pendingRequests.push(data);
    io.emit("newRideRequest", data);
  });

  // Driver accepts
  socket.on("acceptRequest", (data) => {
    io.emit("requestAccepted", data);
  });

  // Remove disconnected drivers
  socket.on("disconnect", () => {
    delete availableDrivers[socket.id];
    io.emit("updateDrivers", Object.values(availableDrivers));
  });
});

http.listen(3000, () => console.log("Server running on http://localhost:3000"));
