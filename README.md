# Apna College Practical Project

This repository contains the source code for the Apna College Practical project, consisting of a React frontend (Client) and an Express backend (Server).

## Prerequisites

Ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- [MongoDB](https://www.mongodb.com/) (local or Atlas URI)

## Installation

Before running the application, you need to install the dependencies for both the client and the server.

### 1. Install Server Dependencies
```bash
cd server
npm install
```

### 2. Install Client Dependencies
```bash
cd ../client
npm install
```

---

## Configuration

### Server Configuration
Create a `.env` file in the `server` directory with the following variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### Client Configuration
No specific configuration is required for the client in development as it proxies requests or connects directly, but ensure your API endpoints match the server port (default 5000).

---

## Running the Application

### Server (Backend)

To run the server in development mode (with hot-reloading using `nodemon`):
```bash
cd server
npm run dev
```

To run the server in production mode:
```bash
cd server
npm start
```

The server usually runs on [http://localhost:5000](http://localhost:5000).

### Client (Frontend)

To run the client in development mode:
```bash
cd client
npm run dev
```
The application will be available at strict port, usually [http://localhost:5173](http://localhost:5173).

---

## Building for Production

### Client Build
To create a production-ready build of the frontend application:

```bash
cd client
npm run build
```
This command generates a `dist` folder containing the optimized static files.

To preview the production build locally:
```bash
cd client
npm run preview
```
