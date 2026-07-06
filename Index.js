const express = require('express');
const app = express();
const PORT = process.env.PORT || 8000;

app.get('/', (req, res) => {
  res.json({ message: "Ready4help API running" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
