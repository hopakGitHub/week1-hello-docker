const express = require('express');

const app = express();

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.type('text/plain').send('Hello, Docker!');
});

const port = process.env.PORT || 3000;

// run only if directly executed (not when required by tests)
if (require.main === module) {
  app.listen(port, () => console.log(`listening on ${port}`));
}

module.exports = app;
