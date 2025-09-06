var express = require('express');
var router = express.Router();
const mongoose = require('mongoose');


// Product schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
});

const Product = mongoose.model('Product', productSchema);

// Create
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ message: 'Product created', product });
  } catch (err) {
    res.status(400).json({ error: 'Creation failed', details: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const products = await Product.find();
  const formatted = products.map(p => ({
    id: p._id,
    name: p.name,
    quantity: p.quantity,
    price: p.price
  }));
  res.json(formatted);
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product updated', product });
  } catch (err) {
    res.status(400).json({ error: 'Update failed', details: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const result = await Product.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(400).json({ error: 'Delete failed' });
  }
});

module.exports = router;