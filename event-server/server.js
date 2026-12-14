
const http = require("http");
const hotelEvents = require("./hotelEvents");

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/book" && req.method === "GET") {
    hotelEvents.emit("booking", "John Doe");
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Booking event triggered!");
  }

  else if (req.url === "/checkin" && req.method === "GET") {
    hotelEvents.emit("checkin", "Alice");
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Check-in event triggered!");
  }

  else if (req.url === "/checkout" && req.method === "GET") {
    hotelEvents.emit("checkout", "Bob");
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Checkout event triggered!");
  }

  else if (req.url === "/inspect" && req.method === "GET") {
    const listeners = hotelEvents.listeners("booking");
    console.log("👀 Booking Listeners:", listeners);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      event: "booking",
      totalListeners: listeners.length
    }));
  }

  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Invalid route. Try /book, /checkin, /checkout, /inspect");
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});