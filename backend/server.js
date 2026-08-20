const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrowing = require('./models/Borrowing');

const app = express();
const PORT = process.env.PORT || 5000;

// Core Middleware
app.use(cors());
app.use(express.json());

// Custom Request Logger Middleware
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] [${req.path}] [${timestamp}]`);
  next();
};

// Apply Request Logger Globally
app.use(requestLogger);

// In-Memory Data (Task 3)
let booksInMemory = [
  { _id: '1', title: 'Clean Code', author: 'Robert C. Martin', category: 'Software Engineering', isbn: '978-0132350884', available: true },
  { _id: '2', title: 'The Pragmatic Programmer', author: 'Andrew Hunt & David Thomas', category: 'Software Engineering', isbn: '978-0201616224', available: true },
  { _id: '3', title: 'Design Patterns', author: 'Erich Gamma et al.', category: 'Architecture', isbn: '978-0201633610', available: false },
  { _id: '4', title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', category: 'Web Development', isbn: '978-0596517748', available: true },
  { _id: '5', title: 'Refactoring', author: 'Martin Fowler', category: 'Software Engineering', isbn: '978-0201485677', available: true },
  { _id: '6', title: "You Don't Know JS", author: 'Kyle Simpson', category: 'Web Development', isbn: '978-1491904244', available: false }
];

let borrowingsInMemory = [
  { _id: '101', memberName: 'Alice Smith', bookTitle: 'Design Patterns', borrowDate: '2026-08-01', returnDate: '2026-08-15', status: 'borrowed' }
];

// Task 3: REST API Endpoints

// GET /api/v1/books - Return all books
app.get('/api/v1/books', async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const dbBooks = await Book.find();
      if (dbBooks.length > 0) {
        return res.status(200).json(dbBooks);
      }
    }
    return res.status(200).json(booksInMemory);
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/borrowings - Return all borrowing records
app.get('/api/v1/borrowings', async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const dbBorrowings = await Borrowing.find().populate('memberId').populate('bookId');
      if (dbBorrowings.length > 0) {
        return res.status(200).json(dbBorrowings);
      }
    }
    return res.status(200).json(borrowingsInMemory);
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/borrowings - Create a new borrowing record
app.post('/api/v1/borrowings', async (req, res, next) => {
  try {
    const { memberName, bookTitle, borrowDate, returnDate } = req.body;
    
    if (!memberName || !bookTitle || !borrowDate || !returnDate) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: memberName, bookTitle, borrowDate, returnDate'
      });
    }

    // Check Availability in MongoDB if connected
    if (mongoose.connection.readyState === 1) {
      const book = await Book.findOne({ title: new RegExp(`^${bookTitle.trim()}$`, 'i') });

      // If book does not exist or is not available, reject with error message
      if (!book || !book.available) {
        return res.status(400).json({
          success: false,
          message: 'Book not available'
        });
      }

      // 1. Find or create Member
      let member = await Member.findOne({ name: new RegExp(`^${memberName.trim()}$`, 'i') });
      if (!member) {
        member = await Member.create({
          name: memberName,
          email: `${memberName.toLowerCase().replace(/\s+/g, '')}${Date.now().toString().slice(-4)}@example.com`,
          phone: '9876543210',
          department: 'Computer Engineering'
        });
      }

      // 2. Mark book as not available
      book.available = false;
      await book.save();

      // 3. Create Borrowing record
      const dbBorrowing = await Borrowing.create({
        memberId: member._id,
        bookId: book._id,
        borrowDate: new Date(borrowDate),
        returnDate: new Date(returnDate),
        status: 'borrowed'
      });

      const populatedBorrowing = await Borrowing.findById(dbBorrowing._id)
        .populate('memberId')
        .populate('bookId');

      return res.status(201).json(populatedBorrowing);
    }

    // In-memory availability check
    const inMemBook = booksInMemory.find(b => b.title.toLowerCase() === bookTitle.trim().toLowerCase());
    if (!inMemBook || !inMemBook.available) {
      return res.status(400).json({
        success: false,
        message: 'Book not available'
      });
    }

    // Mark in-memory book as false
    inMemBook.available = false;

    const newBorrowing = {
      _id: Date.now().toString(),
      memberName,
      bookTitle,
      borrowDate,
      returnDate,
      status: 'borrowed'
    };

    borrowingsInMemory.push(newBorrowing);
    return res.status(201).json(newBorrowing);
  } catch (error) {
    next(error);
  }
});

// Task 5: MongoDB Mongoose Validation Test Endpoint
app.post('/api/v1/test-db', async (req, res, next) => {
  try {
    const newBook = new Book(req.body);
    const savedBook = await newBook.save();
    return res.status(201).json({ success: true, data: savedBook });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        errorType: 'ValidationError',
        message: error.message
      });
    }
    next(error);
  }
});

// MongoDB Connection & Seeding
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/library_db';
mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 })
  .then(async () => {
    console.log('Successfully connected to MongoDB.');
    // Re-seed books to reflect initial set of books
    await Book.deleteMany({});
    await Book.insertMany([
      { title: 'Clean Code', author: 'Robert C. Martin', category: 'Software Engineering', isbn: '978-0132350884', available: true },
      { title: 'The Pragmatic Programmer', author: 'Andrew Hunt & David Thomas', category: 'Software Engineering', isbn: '978-0201616224', available: true },
      { title: 'Design Patterns', author: 'Erich Gamma et al.', category: 'Architecture', isbn: '978-0201633610', available: false },
      { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', category: 'Web Development', isbn: '978-0596517748', available: true },
      { title: 'Refactoring', author: 'Martin Fowler', category: 'Software Engineering', isbn: '978-0201485677', available: true },
      { title: "You Don't Know JS", author: 'Kyle Simpson', category: 'Web Development', isbn: '978-1491904244', available: false }
    ]);
    console.log('Seeded sample books to MongoDB.');
  })
  .catch((err) => console.log('MongoDB Connection Notice:', err.message));

// Global Error Handling Middleware (Must be last middleware)
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: 'ServerError'
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
