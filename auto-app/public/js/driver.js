const socket = io();

function goOnline() {
  let name = document.getElementById("driverName").value;

  navigator.geolocation.getCurrentPosition((pos) => {
    socket.emit("driverAvailable", {
      name,
      lat: pos.coords.latitude,
      lng: pos.coords.longitude
    });

    alert("You are online!");
  });
}

socket.on("newRideRequest", (data) => {
  let reqList = document.getElementById("requestList");
  reqList.innerHTML += `
    <li>
      ${data.studentName}
      <button class="btn btn-sm btn-primary" onclick="accept('${data.studentName}')">Accept</button>
    </li>
  `;
});

function accept(student) {
  socket.emit("acceptRequest", {
    driverName: document.getElementById("driverName").value,
    student
  });
}

function updateLocation() {
  navigator.geolocation.getCurrentPosition((pos) => {
    socket.emit("driverLocationUpdate", {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude
    });
  });
}
