// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3001';

// const API_PATH = 'books-mongo'; // Uncomment to use the MongoDB version
const API_PATH = 'books'; // Uncomment to use the in-memory version

function Books() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', year: '' });
  const [selectedBookId, setSelectedBookId] = useState(null);

  // Load all books
  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_BASE}/${API_PATH}`);
      setBooks(res.data);
    } catch (err) {
      console.error('Error fetching books:', err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create or Update Book
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedBookId) {
        // Update
        await axios.put(`${API_BASE}/${API_PATH}/${selectedBookId}`, form);
      } else {
        // Create
        await axios.post(`${API_BASE}/${API_PATH}`, form);
      }
      setForm({ title: '', author: '', year: '' });
      setSelectedBookId(null);
      fetchBooks();
    } catch (err) {
      console.error('Error saving book:', err);
    }
  };

  // Edit a book
  const handleEdit = (book) => {
    setForm({ title: book.title, author: book.author, year: book.year });
    setSelectedBookId(book.id);
  };

  // Delete a book
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/${API_PATH}/${id}`);
      fetchBooks();
    } catch (err) {
      console.error('Error deleting book:', err);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>📚 Book Manager</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          required
        />
        <input
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
          required
        />
        <button type="submit" style={{ marginLeft: '1rem' }}>
          {selectedBookId ? '🔄 Update Book' : '➕ Add Book'}
        </button>
      </form>

      <h2>All Books</h2>
      {books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book, i) => (
              <tr key={book.id }>
                <td>{i+1}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
                <td>
                  <button onClick={() => handleEdit(book)}>✏️Edit</button>
                  <button onClick={() => handleDelete(book.id)} style={{ marginLeft: '1rem' }}>
                    🗑️Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Books;
