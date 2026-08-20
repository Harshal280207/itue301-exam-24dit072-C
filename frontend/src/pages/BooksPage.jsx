import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';

function BooksPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/books')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        return response.json();
      })
      .then((books) => {
        setData(books);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const totalBooks = data.length;
  const availableBooks = data.filter((book) => book.available).length;

  return (
    <div className="container">
      <h2>Library Books</h2>

      {!loading && !error && (
        <div className="summary-banner">
          <div>
            <h3>Book Catalog Overview</h3>
            <div className="summary-stats">
              <span>Total Books: <strong>{totalBooks}</strong></span>
              <span>Available Remaining: <strong>{availableBooks}</strong></span>
            </div>
          </div>
        </div>
      )}

      {loading && <p style={{ color: '#64748b' }}>Loading books from library database...</p>}
      
      {error && <div className="alert alert-error">Error: {error}</div>}

      {!loading && !error && (
        <div className="books-grid">
          {data.length === 0 ? (
            <p>No books available in the catalog.</p>
          ) : (
            data.map((book) => (
              <BookCard
                key={book._id || book.isbn || book.title}
                title={book.title}
                author={book.author}
                category={book.category}
                available={book.available}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default BooksPage;
