const productService = require("../services/product.service");

// Handle GET /products
const getAllProducts = (req, res) => {
  const products = productService.getAll();
  res.status(200).json(products);
};

// Handle GET /products/:id
const getProductById = (req, res) => {
  const id = Number(req.params.id);

  // Reject IDs that are not positive integers
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  const product = productService.getById(id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};

module.exports = {
  getAllProducts,
  getProductById,
};
