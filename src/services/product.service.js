// In-memory product storage (resets when the server restarts)
let products = [
  { id: 1, name: "Wireless Mouse", price: 25.99, stock: 120 },
  { id: 2, name: "Mechanical Keyboard", price: 89.5, stock: 45 },
  { id: 3, name: "USB-C Hub", price: 39.0, stock: 80 },
];

// Track the next ID to assign to a new product
let nextId = 4;

// Return all products
const getAll = () => {
  return products;
};

// Return a single product by ID, or undefined if not found
const getById = (id) => {
  return products.find((product) => product.id === id);
};

// Create a new product and return it
const create = ({ name, price, stock }) => {
  const newProduct = { id: nextId++, name, price, stock };
  products.push(newProduct);
  return newProduct;
};

module.exports = {
  getAll,
  getById,
  create,
};
