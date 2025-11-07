const express = require('express');
const app = express();
const port = 3000;
const itemsRouter = require('./routes/items');

// Middleware to parse JSON bodies
app.use(express.json());

// Routes
app.use('/api', itemsRouter);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Node.js Sample App!' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});