const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "chat",
  password: "4031",
  port: 5432,
});

// GET
app.get("/api/messages", async (req, res) => {
  const result = await pool.query("SELECT * FROM messages ORDER BY id ASC");
  res.json(result.rows);
});

// POST
app.post("/api/messages", async (req, res) => {
  const { username, text } = req.body;
  const result = await pool.query(
    "INSERT INTO messages (username, text) VALUES ($1, $2) RETURNING *",
    [username, text]
  );
  res.json(result.rows[0]);
});

app.listen(3000, () => console.log("3000番で起動"));
