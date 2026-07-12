const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 27121;

http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && req.url.startsWith("/code")) {
    try {
      let code = fs.readFileSync(path.join(__dirname, "index.js"), "utf-8");
      if (req.url.includes("singleTest=1")) {
        code = code.replace("const numTests = await getNum();", "const numTests = 1;");
      }
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(code);
    } catch (e) {
      res.writeHead(500);
      res.end(e.message);
    }
    return;
  }

  if (req.method === "POST" && req.url === "/write") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const { input, output } = JSON.parse(body);
        fs.writeFileSync(path.join(__dirname, "../data/input.txt"), input + "\n");
        fs.writeFileSync(path.join(__dirname, "../data/output.txt"), output + "\n");
        res.writeHead(200);
        res.end("OK");
      } catch (e) {
        res.writeHead(400);
        res.end(e.message);
      }
    });
    return;
  }

  res.writeHead(404);
  res.end();
}).listen(PORT, "127.0.0.1", () => {
  console.log(`Listening on http://127.0.0.1:${PORT}`);
});
