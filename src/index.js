/**
 * Tech Learning Web App - Main Entry Point
 * 
 * This is the main server file for the Tech Learning Web App.
 * It sets up an Express.js server with basic middleware and routes.
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());

// Enable CORS
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Tech Learning Web App!',
    version: '1.0.0',
    status: 'running'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// API routes placeholder
app.get('/api', (req, res) => {
  res.json({
    message: 'Tech Learning API',
    endpoints: [
      'GET /api/courses - Get available courses',
      'GET /api/users - Get users',
      'POST /api/users - Create user'
    ]
  });
});

// Rating endpoint
const fs = require('fs');
const ratingsFile = path.join(__dirname, '../ratings.json');

app.post('/api/rate', (req, res) => {
  const { rating } = req.body;
  console.log('Received rating:', rating);
  // Read existing ratings
  let ratings = [];
  if (fs.existsSync(ratingsFile)) {
    try {
      ratings = JSON.parse(fs.readFileSync(ratingsFile, 'utf8'));
    } catch (err) {
      ratings = [];
    }
  }
  // Add new rating
  const now = new Date();
  const pad = n => n.toString().padStart(2, '0');
  const customTime = `${now.getUTCFullYear()}-${pad(now.getUTCMonth()+1)}-${pad(now.getUTCDate())}:${pad(now.getUTCHours()+1)}:${pad(now.getUTCMinutes())}`;
  ratings.push({ rating: Number(rating), timestamp: customTime });
  // Save ratings
  fs.writeFileSync(ratingsFile, JSON.stringify(ratings, null, 2));
  res.json({ success: true });
});

// Dashboard: Get all ratings
app.get('/api/ratings', (req, res) => {
  let ratings = [];
  if (fs.existsSync(ratingsFile)) {
    try {
      ratings = JSON.parse(fs.readFileSync(ratingsFile, 'utf8'));
    } catch (err) {
      ratings = [];
    }
  }
  res.json({ ratings });
});

// Dashboard view counter
const mainViewsFile = path.join(__dirname, '../mainviews.json');
app.post('/api/main-view', (req, res) => {
  let views = 0;
  if (fs.existsSync(mainViewsFile)) {
    try {
      views = JSON.parse(fs.readFileSync(mainViewsFile, 'utf8')).views || 0;
    } catch (err) {
      views = 0;
    }
  }
  views++;
  fs.writeFileSync(mainViewsFile, JSON.stringify({ views }, null, 2));
  res.json({ views });
});
app.get('/api/main-view', (req, res) => {
  let views = 0;
  if (fs.existsSync(mainViewsFile)) {
    try {
      views = JSON.parse(fs.readFileSync(mainViewsFile, 'utf8')).views || 0;
    } catch (err) {
      views = 0;
    }
  }
  res.json({ views });
});
const viewsFile = path.join(__dirname, '../views.json');
app.post('/api/dashboard-view', (req, res) => {
  let views = 0;
  if (fs.existsSync(viewsFile)) {
    try {
      views = JSON.parse(fs.readFileSync(viewsFile, 'utf8')).views || 0;
    } catch (err) {
      views = 0;
    }
  }
  views++;
  fs.writeFileSync(viewsFile, JSON.stringify({ views }, null, 2));
  res.json({ views });
});
app.get('/api/dashboard-view', (req, res) => {
  let views = 0;
  if (fs.existsSync(viewsFile)) {
    try {
      views = JSON.parse(fs.readFileSync(viewsFile, 'utf8')).views || 0;
    } catch (err) {
      views = 0;
    }
  }
  res.json({ views });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: 'The requested endpoint does not exist'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: 'Something went wrong!'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Tech Learning App server is running on port ${PORT}`);
  console.log(`📖 Visit http://localhost:${PORT} to get started`);
});

module.exports = app;