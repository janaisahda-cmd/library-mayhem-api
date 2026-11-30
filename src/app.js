// Builds the Express app. Does NOT start listening - server.js does that.
const express = require('express');
const path = require('path');
const cors = require('cors');
const routes = require('./routes');
const notFound = require('./middlewares/not-found');
const errorHandler = require('./middlewares/error-handler');
const env = require('./config/env');

const app = express();

const allowed = String(env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      // allow tools with no Origin (curl, Postman, server-to-server)
      if (!origin) return cb(null, true);
      if (allowed.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
  })
);

app.use(express.json());

// Pictures that hosts upload are served from /uploads
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Hub Contract: every endpoint lives under /api/v1
app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;