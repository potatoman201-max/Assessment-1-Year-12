const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const db = new sqlite3.Database("./test.db"); // open the database

app.use(express.static(path.join(__dirname, "public"))); // serve your HTML/CSS/JS

// e.g. /api/games?search=mario&genre=Platformer
app.get("/api/games", (req, res) => {
  const search = req.query.search || "";
  const genre = req.query.genre || "";

  const sql = `
    SELECT g.game_id, g.title, g.release_year, g.genre,
           p.name AS publisher, p.headquarters
    FROM popular_games g
    JOIN publishers p ON g.publisher_id = p.publisher_id
    WHERE g.title LIKE ? AND (? = '' OR g.genre = ?)
    ORDER BY g.title`;

  // the ? placeholders stop SQL injection (the "secure" part of the rubric)
  db.all(sql, [`%${search}%`, genre, genre], (err, rows) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(rows); // send the results to the front end as JSON
  });
});

app.listen(3000, () => console.log("Running on http://localhost:3000"));
