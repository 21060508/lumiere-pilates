const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());

// données en mémoire
let reservations = [];
let messages = [];

// connexion dashboard
io.on("connection", (socket) => {
  console.log("Dashboard connecté");

  socket.emit("initData", {
    reservations,
    messages
  });
});

// ajouter réservation
app.post("/reservations", (req, res) => {
  const data = { id: Date.now(), ...req.body };
  reservations.unshift(data);

  io.emit("newReservation", data);

  res.json(data);
});

// ajouter message
app.post("/messages", (req, res) => {
  const data = { id: Date.now(), ...req.body };
  messages.unshift(data);

  io.emit("newMessage", data);

  res.json(data);
});

// lancer serveur
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});
}); 
