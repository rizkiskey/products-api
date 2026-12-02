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

// Replace an existing product by ID, or return undefined if not found
const update = (id, { name, price, stock }) => {
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) {
    return undefined;
  }

  const updatedProduct = { id, name, price, stock };
  products[index] = updatedProduct;
  return updatedProduct;
};

// Delete a product by ID, return true if deleted or false if not found
const remove = (id) => {
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) {
    return false;
  }

  products.splice(index, 1);
  return true;
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
