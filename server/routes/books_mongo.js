var express = require('express');
var router = express.Router();
const mongoose = require('mongoose');


// Book Schema
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number, required: true },
});

const Book = mongoose.model('Book', bookSchema);

// ----------------------- ROUTES ----------------------------

// a) Create a book
router.post('/', async (req, res) => {
  try {
    const { title, author, year } = req.body;
    const newBook = new Book({ title, author, year });
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create book', details: err.message });
  }
});

// b) Get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find();
    const new_books = books.map(book => ({ ...book._doc, id: book._id }));
    res.json(new_books);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// c) Get book by ID
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    const new_book = { ...book._doc, id: book._id };
    res.json(new_book);
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

// d) Update book by ID
router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updatedBook) return res.status(404).json({ error: 'Book not found' });
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ error: 'Update failed', details: err.message });
  }
});

// e) Delete book by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ error: 'Book not found' });
    res.json({ message: 'Book deleted', book: deletedBook });
  } catch (err) {
    res.status(400).json({ error: 'Delete failed' });
  }
});

module.exports = router;
