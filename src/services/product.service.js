// In-memory product storage (resets when the server restarts)
let products = [
  { id: 1, name: "Wireless Mouse", price: 25.99, stock: 120 },
  { id: 2, name: "Mechanical Keyboard", price: 89.5, stock: 45 },
  { id: 3, name: "USB-C Hub", price: 39.0, stock: 80 },
];

// Return all products
const getAll = () => {
  return products;
};

// Return a single product by ID, or undefined if not found
const getById = (id) => {
  return products.find((product) => product.id === id);
};

module.exports = {
  getAll,
  getById,
};
