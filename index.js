const express = require('express');
const app = express();

// Root route — return current date and time
app.get('/', (req, res) => {
  const now = new Date();
  res.json({
    message: 'Current server date and time',
    date: now.toDateString(),
    time: now.toLocaleTimeString(),
    iso: now.toISOString()
  });
});

// Start server on port 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
