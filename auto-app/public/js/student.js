const socket = io();
let map = L.map('map').setView([22.3, 73.2], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

let driverMarker = null;

socket.on("updateDrivers", (drivers) => {
  let list = document.getElementById("driverList");
  list.innerHTML = "";
  drivers.forEach(d => {
    list.innerHTML += `<li>${d.name} (${d.lat}, ${d.lng})</li>`;
  });
});

socket.on("requestAccepted", (data) => {
  alert(`${data.driverName} accepted your request!`);
});

function sendRequest() {
  let name = document.getElementById("studentName").value;
  socket.emit("rideRequest", { studentName: name, time: Date.now() });
  alert("Ride requested!");
}

function getDriverLocation() {
  socket.on("updateDrivers", (drivers) => {
    if (drivers.length > 0) {
      let d = drivers[0];

      if (!driverMarker) {
        driverMarker = L.marker([d.lat, d.lng]).addTo(map);
      } else {
        driverMarker.setLatLng([d.lat, d.lng]);
      }
    }
  });

  alert("Driver location updated on map!");
}
