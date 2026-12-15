const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  res.setHeader("Content-Type", "application/json");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === "/" && req.method === "GET") {
    res.end(JSON.stringify({
      message: "AnimeFlow AI Backend is running!",
      status: "success"
    }));
    return;
  }

  if (
    req.method === "POST" &&
    (req.url === "/generate-image" ||
     req.url === "/generate-video")
  ) {
    res.writeHead(501);
    res.end(JSON.stringify({
      message: "AI generation service is not connected yet."
    }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(PORT, () => {
  console.log(`AnimeFlow backend running on port ${PORT}`);
});
