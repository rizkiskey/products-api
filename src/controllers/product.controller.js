const productService = require("../services/product.service");

// Handle GET /products
const getAllProducts = (req, res) => {
  const products = productService.getAll();
  res.status(200).json(products);
};

module.exports = {
  getAllProducts,
};
