import React, { useState, useEffect } from 'react';

function BorrowPage() {
  const [memberName, setMemberName] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [borrowDate, setBorrowDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [booksList, setBooksList] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/books')
      .then(res => res.json())
      .then(data => setBooksList(data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);
    
    try {
      const response = await fetch('http://localhost:5000/api/v1/borrowings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ memberName, bookTitle, borrowDate, returnDate })
      });

      const data = await response.json();

      if (!response.ok) {
        setIsError(true);
        setMessage(data.message || 'Book not available');
        return;
      }

      const title = data.bookTitle || data.bookId?.title || bookTitle;
      setIsError(false);
      setMessage(`Borrowing recorded successfully for "${title}"!`);
      setMemberName('');
      setBookTitle('');
      setBorrowDate('');
      setReturnDate('');

      // Refresh books list after borrowing
      fetch('http://localhost:5000/api/v1/books')
        .then(res => res.json())
        .then(updatedBooks => setBooksList(updatedBooks));

    } catch (err) {
      setIsError(true);
      setMessage('Book not available');
    }
  };

  return (
    <div className="container">
      <h2>Borrow a Book</h2>

      {message && (
        <div className={isError ? "alert alert-error" : "alert alert-success"}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Member Name:</label>
          <input
            type="text"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            placeholder="Enter member name"
            required
          />
        </div>

        <div className="form-group">
          <label>Select Book from Library:</label>
          <select
            onChange={(e) => setBookTitle(e.target.value)}
            value={bookTitle}
          >
            <option value="">-- Choose a Book --</option>
            {booksList.map((b) => (
              <option key={b._id || b.isbn} value={b.title}>
                {b.title} ({b.available ? 'Available' : 'Not Available'})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Book Title (or type manually):</label>
          <input
            type="text"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="form-group">
          <label>Borrow Date:</label>
          <input
            type="date"
            value={borrowDate}
            onChange={(e) => setBorrowDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Return Date:</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="button">Submit Borrow Request</button>
      </form>

      {/* Live State Display requirement */}
      <div className="live-preview">
        <h4>Live State Preview:</h4>
        <p><strong>Member Name:</strong> {memberName || 'Not entered'}</p>
        <p><strong>Selected Book:</strong> {bookTitle || 'None selected'}</p>
        <p><strong>Borrow Date:</strong> {borrowDate || 'Not selected'}</p>
        <p><strong>Return Date:</strong> {returnDate || 'Not selected'}</p>
      </div>
    </div>
  );
}

export default BorrowPage;
