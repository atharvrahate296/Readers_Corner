# Readers's Corner

A modern online bookstore built with React, Vite, Node.js, Express, and MongoDB.

## Project Structure
- `frontend/`: React frontend application
- `backend/`: Express backend API
- `backend/config/`: database connection setup
- `backend/controllers/`: route handlers for auth, books, cart, and orders
- `backend/routes/`: API route definitions

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `backend/` or copy `.env.example` and update values:
   ```bash
   cp .env.example .env
   ```
4. Set `MONGO_URI` to your MongoDB connection string and `JWT_SECRET` to a secure secret.
5. Start the server:
   ```bash
   npm run dev
   ```
   The backend listens on `http://localhost:5000` by default.

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend runs on `http://localhost:5173` (or another port shown by Vite).

## Required Environment Variables
In `backend/.env`:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.example.mongodb.net/<dbname>
PORT=5000
JWT_SECRET=your_jwt_secret
```

## Features
- User registration and login with JWT authentication
- Browse books in a searchable catalogue
- Add books to cart, update quantities, and remove items
- Checkout flow with invoice generation via PDF
- Protected routes for cart and order actions
- Branded PDF receipt with customer name and email