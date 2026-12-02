const express = require("express");

const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Health check endpoint to verify the server is running
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

module.exports = app;
