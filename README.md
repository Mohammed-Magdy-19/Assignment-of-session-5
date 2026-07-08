# Book API
A lightweight Express.js REST API for managing a collection of books in memory.

[![Build Status](https://img.shields.io/badge/build-status-not_configured-lightgrey)](#)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](#)
[![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)](#)

## 🚀 Features
- Exposes REST endpoints to list all books, fetch a single book by ID, and create new books.
- Accepts JSON payloads and validates required fields before creating a record.
- Uses HTTP status codes for successful and invalid requests.
- Logs incoming requests in development mode with Morgan.
- Stores book data in memory only, so it resets when the server restarts.

## 🛠️ Tech Stack & Dependencies
- Node.js
- Express.js
- dotenv for environment variable loading
- morgan for request logging
- nodemon for local development auto-reloading

## 📦 Architecture
The application is a single-file Express server that handles routing and in-memory data operations.

```text
Client Request
   ↓
Express App
   ↓
Route Handler
   ↓
In-Memory books Array
   ↓
JSON Response
```

The main implementation lives in [index.js](index.js), where the HTTP routes and initial sample data are defined.

## 🔧 Prerequisites & Installation
- Node.js and npm are required.
- No explicit Node.js version is pinned in the project files.

```bash
git clone <repository-url>
cd "Assignment of session 5"
npm install
```

## 🚀 Usage & Getting Started
### Development
Run the server with nodemon for automatic restarts during development:

```bash
npx nodemon index.js
```

### Production
Run the server directly with Node.js:

```bash
node index.js
```

The server runs on port 3001 by default.

### Example Requests
List all books:

```bash
curl http://localhost:3001/books
```

Create a new book:

```bash
curl -X POST http://localhost:3001/books \
  -H "Content-Type: application/json" \
  -d '{"title":"The Pragmatic Programmer","author":"Andrew Hunt","year":1999,"genre":"Programming","price":35,"instock":true}'
```

## 🧪 Running Tests
No automated test suite is currently configured. The existing npm test script is a placeholder and will exit with an error until tests are added.

```bash
npm test
```

## 📄 License
This project is licensed under the ISC license, as specified in [package.json](package.json).

## 📁 Project Structure
```text
.
├── index.js
├── package.json
├── package-lock.json
└── README.md
```
