// Handle requests to routes that do not exist
const notFoundHandler = (req, res) => {
  res
    .status(404)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Handle all errors passed to next(err) or thrown in route handlers
// Express recognizes error handlers by their four arguments, so keep all of them
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Malformed JSON body (thrown by express.json())
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  // Request body is too large
  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Request body is too large" });
  }

  // Unexpected error: log it on the server, but hide details from the client
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
