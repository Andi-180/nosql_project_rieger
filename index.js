const PORT = 8000
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const fetch = require('node-fetch')
require('dotenv').config()

const app = express();

app.use(morgan('tiny'));
app.use(cors());
app.use(express.json());

app.get('/burgers', (req, res) => {
  const url = process.env.DATA_URL;
  const options = {
    method: 'GET',
    headers: {
      'X-Cassandra-Token': process.env.ASTRA_TOKEN,
      Accept: 'application/json'
    }
  };
  fetch(url, options)
    .then(response => response.json())
    .then(json => {
      res.json(json);
    })
    .catch(err => {
      console.error(err);
    });
});

function notFound(req, res, next) {
  res.status(404);
  const error = new Error('Not Found - ' + req.originalUrl);
  next(error);
}

app.use(notFound);

function errorHandler(error, req, res) {
  res.status(res.statusCode || 500);
  res.json({
    message: error.message
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
});