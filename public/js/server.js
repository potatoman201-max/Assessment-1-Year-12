const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const PORT = 3000;

// Connect to SQLite database
const db = new Database(path.join(__dirname, "test.db"));

console.log("Connected to SQLite database successfully!");

// Serve static files
app.use("/static", express.static(path.join(__dirname, "static")));

// Display homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "templates", "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
