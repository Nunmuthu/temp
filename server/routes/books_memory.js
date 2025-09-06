var express = require('express');
var router = express.Router();

// In-memory book storage
let books = [];
let nextId = 1;

// a) Create a book
router.post('/', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ error: 'All fields are required: title, author, year' });
  }

  const newBook = {
    id: nextId++,
    title,
    author,
    year,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// b) Get all books
router.get('/', (req, res) => {
  res.json(books);
});

// c) Get book by ID
router.get('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) return res.status(404).json({ error: 'Book not found' });

  res.json(book);
});

// d) Update book by ID
router.put('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author, year } = req.body;

  const book = books.find(b => b.id === bookId);
  if (!book) return res.status(404).json({ error: 'Book not found' });

  if (title) book.title = title;
  if (author) book.author = author;
  if (year) book.year = year;

  res.json(book);
});

// e) Delete book by ID
router.delete('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === bookId);

  if (index === -1) return res.status(404).json({ error: 'Book not found' });

  const deletedBook = books.splice(index, 1);
  res.json({ message: 'Book deleted', book: deletedBook[0] });
});

module.exports = router;