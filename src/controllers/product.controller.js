const productService = require("../services/product.service");

// Validate product payload and return a list of error messages
const validateProduct = (body) => {
  const errors = [];
  const { name, price, stock } = body || {};

  if (typeof name !== "string" || name.trim() === "") {
    errors.push("name is required and must be a non-empty string");
  }

  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
    errors.push("price is required and must be a non-negative number");
  }

  if (!Number.isInteger(stock) || stock < 0) {
    errors.push("stock is required and must be a non-negative integer");
  }

  return errors;
};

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

// Handle POST /products
const createProduct = (req, res) => {
  const errors = validateProduct(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  const { name, price, stock } = req.body;
  const newProduct = productService.create({ name: name.trim(), price, stock });

  res.status(201).json(newProduct);
};

// Handle PUT /products/:id
const updateProduct = (req, res) => {
  const id = Number(req.params.id);

  // Reject IDs that are not positive integers
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  const errors = validateProduct(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  const { name, price, stock } = req.body;
  const updatedProduct = productService.update(id, {
    name: name.trim(),
    price,
    stock,
  });

  if (!updatedProduct) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(updatedProduct);
};

// Handle DELETE /products/:id
const deleteProduct = (req, res) => {
  const id = Number(req.params.id);

  // Reject IDs that are not positive integers
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  const deleted = productService.remove(id);

  if (!deleted) {
    return res.status(404).json({ message: "Product not found" });
  }

  // 204 means success with no response body
  res.status(204).send();
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
