# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Server Management
```bash
# Start production server
npm start

# Start development server with auto-restart
npm run dev

# Check server health
curl http://localhost:3000/health
```

### Testing
```bash
# Run all tests
npm test

# Run tests in watch mode (auto-rerun on file changes)
npm run test:watch

# Run specific test file
npm test tests/app.test.js
```

### Code Quality
```bash
# Lint all source files
npm run lint

# Lint and automatically fix issues
npm run lint:fix

# Build for production
npm run build
```

### Development Setup
```bash
# Install dependencies
npm install

# Start development environment
npm run dev
```

## Architecture Overview

This is a Node.js web application with a simple Express.js backend serving both API endpoints and static frontend assets.

### Application Structure

**Backend (Express.js Server)**
- Main entry point: `src/index.js`
- Simple Express server with security middleware (Helmet, CORS)
- RESTful API structure with placeholder endpoints
- Serves static files from `public/` directory
- Runs on port 3000 by default (configurable via PORT environment variable)

**Frontend (Vanilla JavaScript SPA)**
- Static HTML/CSS/JS served from `public/` directory
- Interactive course enrollment system
- Smooth scrolling navigation
- Responsive design for learning platform UI
- Client-side JavaScript handles user interactions and animations

**Key API Endpoints:**
- `GET /` - Welcome message and app status
- `GET /health` - Health check endpoint
- `GET /api` - API documentation endpoint
- Static file serving for frontend assets

### Technology Stack
- **Backend**: Node.js, Express.js, Helmet (security), CORS
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Build Tools**: Webpack (configured for production builds)
- **Testing**: Jest framework with basic test structure
- **Linting**: ESLint for code quality

### Development Patterns

**Server Architecture:**
- Middleware-based request processing
- JSON API responses with consistent error handling
- Environment-based configuration (PORT, NODE_ENV)
- Security-first approach with Helmet middleware

**Frontend Architecture:**
- Modular JavaScript functions with clear separation of concerns
- Event-driven user interactions
- Progressive enhancement patterns
- DOM manipulation with vanilla JavaScript

**Testing Strategy:**
- Jest test framework setup
- Basic server and frontend function tests
- Placeholder integration tests structure
- Test files mirror source structure in `tests/` directory

### Key Files
- `src/index.js` - Main Express server application
- `public/index.html` - Frontend HTML structure
- `public/script.js` - Client-side JavaScript functionality
- `public/styles.css` - Frontend styling
- `tests/app.test.js` - Test suite
- `package.json` - Dependencies and scripts configuration

### Environment Requirements
- Node.js >= 16.0.0
- npm >= 8.0.0
- No database dependencies (currently file-based/in-memory)