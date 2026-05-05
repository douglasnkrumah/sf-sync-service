const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'SF Sync Service is running',
    status: 'ok'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});