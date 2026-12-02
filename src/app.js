const express = require("express");
const productRoutes = require("./routes/product.routes");

const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Health check endpoint to verify the server is running
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Mount product routes
app.use("/products", productRoutes);

module.exports = app;
