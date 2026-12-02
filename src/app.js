const express = require("express");
const productRoutes = require("./routes/product.routes");
const {
  notFoundHandler,
  errorHandler,
} = require("./middlewares/error.middleware");

const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Health check endpoint to verify the server is running
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Mount product routes
app.use("/products", productRoutes);

// Handle unknown routes (must come after all routes)
app.use(notFoundHandler);

// Handle errors (must be the last middleware)
app.use(errorHandler);

module.exports = app;
