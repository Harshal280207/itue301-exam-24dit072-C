import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <span className="brand">📚 Library App</span>
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
      <Link to="/borrow">Borrow</Link>
    </nav>
  );
}

export default Navbar;
