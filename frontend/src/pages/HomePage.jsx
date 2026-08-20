import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="container">
      <h1>Library Book Management System</h1>
      <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: '1.6' }}>
        Welcome to the central library portal. Explore our collection of books, monitor real-time availability, and submit book borrowing requests online.
      </p>
      <div style={{ marginTop: '24px', display: 'flex', gap: '16px' }}>
        <Link to="/books" className="button">
          Browse Book Catalog
        </Link>
        <Link to="/borrow" className="button" style={{ background: '#475569' }}>
          Borrow a Book
        </Link>
      </div>
    </div>
  );
}

export default HomePage;
