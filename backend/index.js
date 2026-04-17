const express = require("express");
const cors = require("cors");

const app = express();

// 🔥 IMPORTANT: allow frontend explicitly
app.use(cors({
  origin: "http://localhost:3000"
}));

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.get("/api", (req, res) => {
  res.json({ message: "Hello from backend" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});