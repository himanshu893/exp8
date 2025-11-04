// Import express
const express = require("express");

// Create app object
const app = express();

// Define a route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// Start the server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
