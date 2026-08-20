# Library Book Management System (ITUE301 – Set B)

A simple full-stack Library Book Management System built using React (Frontend), Express.js (Backend), and MongoDB with Mongoose (Database).

## Folder Structure
```
├── frontend/          # React frontend (Vite)
│   ├── src/           # Components & Pages
│   └── package.json
├── backend/           # Express backend
│   ├── models/        # Mongoose schemas (Book, Member, Borrowing)
│   ├── server.js      # REST API & Middleware
│   └── package.json
├── .env.example       # Example environment configuration
├── .gitignore         # Git ignore rules
└── README.md          # Setup & execution instructions
```

---

## Required Environment Variables

Create a `.env` file in the root directory (or inside `backend/`) based on `.env.example`:

```env
MONGO_URI=mongodb://localhost:27017/library_db
PORT=5000
```

---

## Backend Setup & Execution

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run backend server:
   ```bash
   npm start
   # or: node server.js
   ```
   The backend server will run on `http://localhost:5000`.

---

## Frontend Setup & Execution

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start frontend dev server:
   ```bash
   npm run dev
   ```
   The React application will be accessible at `http://localhost:5173`.

---

## MongoDB Setup

1. Ensure MongoDB server (Community Server or MongoDB Compass / local service) is running locally on port `27017` (or provide a MongoDB Atlas connection string).
2. Set `MONGO_URI` in your `.env` file.

---

## Features & Implementation Details

- **Task 1 — Component Architecture**: Includes `HomePage`, `BooksPage`, `BorrowPage`, and `BookCard` with availability conditional rendering.
- **Task 2 — React Router & State**: Navigation bar without full page refresh (`react-router-dom`), controlled form inputs (`useState`), and live state display.
- **Task 3 — Express API & Middleware**: REST endpoints (`GET /api/v1/books`, `GET /api/v1/borrowings`, `POST /api/v1/borrowings`), custom logger middleware `[METHOD] [PATH] [TIMESTAMP]`, and structured global error handler.
- **Task 4 — API Consumption**: React `useEffect` data fetching in `BooksPage` supporting `data`, `loading`, and `error` state lifecycle.
- **Task 5 — Mongoose Schemas & Validation**: `Book`, `Member`, and `Borrowing` schemas with references, validation rules, and structured error responses.
