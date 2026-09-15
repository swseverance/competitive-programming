const express = require("express");
const fs = require("fs");
const path = require("path");

const PORT = 27121;

const app = express();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.use(express.json());

app.get("/code", (req, res) => {
  try {
    const lang = req.query.lang === "cpp" ? "cpp" : "js";
    const singleTest = req.query.singleTest === "1";

    if (lang === "cpp") {
      let code = fs.readFileSync(path.join(__dirname, "main.cpp"), "utf-8");
      if (singleTest) {
        code = code.replace("  int numTests = 1;\n  cin >> numTests;", "  int numTests = 1;");
      }
      res.type("text/plain").send(code);
    } else {
      let code = fs.readFileSync(path.join(__dirname, "index.js"), "utf-8");
      if (singleTest) {
        code = code.replace("const numTests = await getNum();", "const numTests = 1;");
      }
      res.type("text/plain").send(code);
    }
  } catch (e) {
    res.status(500).send(e.message);
  }
});

app.post("/write", (req, res) => {
  try {
    const { input, output } = req.body;
    fs.writeFileSync(path.join(__dirname, "../data/input.txt"), input + "\n");
    fs.writeFileSync(path.join(__dirname, "../data/output.txt"), output + "\n");
    res.send("OK");
  } catch (e) {
    res.status(400).send(e.message);
  }
});

const saveHtml = (filename) => (req, res) => {
  try {
    const { html } = req.body;
    if (typeof html !== "string" || !html) {
      res.status(400).send("Missing html field");
      return;
    }
    fs.writeFileSync(path.join(__dirname, "../analysis", filename), html + "\n");
    res.send("OK");
  } catch (e) {
    res.status(400).send(e.message);
  }
};

app.post("/analyze", saveHtml("problem.html"));
app.post("/editorial", saveHtml("editorial.html"));

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Listening on http://127.0.0.1:${PORT}`);
});
