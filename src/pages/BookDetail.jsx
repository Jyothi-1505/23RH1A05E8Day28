// src/pages/BookDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await API.get(`/books/${id}/`);
        setBook(res.data);
      } catch (err) {
        setError('Failed to fetch book details.');
      }
    };

    fetchBook();
  }, [id]);

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!book) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        &larr; Back
      </button>

      <div className="card mb-4 shadow">
        {book.cover_image && (
          <img
            src={book.cover_image}
            className="card-img-top"
            alt={book.title}
            style={{ maxHeight: '400px', objectFit: 'cover' }}
          />
        )}
        <div className="card-body">
          <h3 className="card-title">{book.title}</h3>
          <h5 className="text-muted">By {book.author}</h5>
          <p className="card-text mt-3">{book.description}</p>
          <ul className="list-group list-group-flush mt-3">
            <li className="list-group-item"><strong>Price:</strong> ${book.price}</li>
            <li className="list-group-item"><strong>Stock:</strong> {book.stock}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
