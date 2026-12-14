const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = 3000;

// Helper function to serve static files (like index.html, CSS)
function serveStaticFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end("Error loading file");
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    }
  });
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // Serve index.html
  if (parsedUrl.pathname === "/" && req.method === "GET") {
    serveStaticFile(res, path.join(__dirname, "public", "index.html"), "text/html");
  }

  // Serve CSS
  else if (parsedUrl.pathname === "/style.css") {
    serveStaticFile(res, path.join(__dirname, "public", "style.css"), "text/css");
  }

  // Route to GET hotel data
  else if (parsedUrl.pathname === "/hotels" && req.method === "GET") {
    fs.readFile(path.join(__dirname, "data.json"), "utf8", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading data");
      } else {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(data);
      }
    });
  }

  // Route to POST (add) a new hotel
  else if (parsedUrl.pathname === "/hotels" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      const newHotel = JSON.parse(body);

      fs.readFile(path.join(__dirname, "data.json"), "utf8", (err, data) => {
        if (err) throw err;
        const hotels = JSON.parse(data);
        newHotel.id = hotels.length ? hotels[hotels.length - 1].id + 1 : 1;
        hotels.push(newHotel);

        fs.writeFile(path.join(__dirname, "data.json"), JSON.stringify(hotels, null, 2), err => {
          if (err) {
            res.writeHead(500);
            res.end("Error saving data");
          } else {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Hotel added successfully" }));
          }
        });
      });
    });
  }

  // 404 route
  else {
    res.writeHead(404);
    res.end("Route not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});