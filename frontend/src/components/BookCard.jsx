import React from 'react';

function BookCard({ title, author, category, available }) {
  const cardClass = available ? 'card available' : 'card unavailable';
  const badgeClass = available ? 'badge available' : 'badge unavailable';
  const availabilityText = available ? 'Available' : 'Not Available';

  return (
    <div className={cardClass}>
      <div>
        <h3 className="card-title">{title}</h3>
        <p className="card-info"><strong>Author:</strong> {author}</p>
        <p className="card-info"><strong>Category:</strong> {category}</p>
      </div>
      <span className={badgeClass}>{availabilityText}</span>
    </div>
  );
}

export default BookCard;
