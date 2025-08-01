// src/pages/BookList.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

function BookList() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await API.get('/books/');
        setBooks(res.data);
      } catch (err) {
        setError('Failed to fetch books');
      }
    };

    fetchBooks();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Available Books</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        {books.map(book => (
          <div key={book.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              {book.cover_image && (
                <img src={book.cover_image} className="card-img-top" alt={book.title} style={{ height: '250px', objectFit: 'cover' }} />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text text-muted small">{book.description.slice(0, 100)}...</p>
                <ul className="list-unstyled">
                  <li><strong>Author:</strong> {book.author}</li>
                  <li><strong>Price:</strong> ${book.price}</li>
                  <li><strong>Stock:</strong> {book.stock}</li>
                </ul>
                <Link to={`/books/${book.id}`} className="btn btn-primary mt-auto">View Details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookList;
