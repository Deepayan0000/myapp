const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 5000;

// API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello 👋 from Deepayan Ghosh's full-stack app!" });
});

// Serve React build files
app.use(express.static(path.join(__dirname, "client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
