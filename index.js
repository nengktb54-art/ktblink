const path = require('path');
const express = require('express');
const { PAGE_TITLE, LINKS_DATA } = require('./src/data/links');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/links', (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).json({
    pageTitle: PAGE_TITLE,
    links: LINKS_DATA,
  });
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
