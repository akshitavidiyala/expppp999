const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Jenkins + Docker CI/CD (Project 2) 👋');
});

app.listen(port, () => {
  console.log(`App 2 is running on port ${port}`);
});
 