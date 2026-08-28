const express = require('express');
const cors = require('cors');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));
app.use(cors());

let grades = [];

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/grades', (req, res) => {
  console.log('Received GET request for grades');
  res.json(grades);
});

app.post('/grades', (req, res) => {
  const { name, subject, score } = req.body;

  if (typeof name !== 'string' || !name.trim() || typeof subject !== 'string' || !subject.trim()) {
    return res.status(400).json({ error: 'name and subject are required' });
  }

  const numericScore = Number(score);
  if (!Number.isFinite(numericScore) || numericScore < 0 || numericScore > 100) {
    return res.status(400).json({ error: 'score must be a number between 0 and 100' });
  }

  const id = Date.now().toString();
  const newGrade = { id, name: name.trim(), subject: subject.trim(), score: numericScore };
  grades.push(newGrade);
  console.log('Received POST request, added new grade:', newGrade);
  res.json(newGrade);
});

const port = Number(process.env.PORT) || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Grade service is running on port ${port}`);
  });
}

module.exports = app;


// To get this Node.js API up and running:
//
//  First, install the dependencies listed in package.json:
//   npm install
//
// Then, start the API server with:
//   node app.js
//
