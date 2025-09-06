import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3001/products';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', quantity: '', price: '' });
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_BASE);
      setProducts(res.data);
    } catch (err) {
      setStatus('Failed to load products');
    }
  };

  // Form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create or update product
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_BASE}/${editingId}`, form);
        setStatus('Product updated successfully');
      } else {
        await axios.post(API_BASE, form);
        setStatus('Product created successfully');
      }
      setForm({ name: '', quantity: '', price: '' });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      setStatus('Operation failed');
    }
  };

  // Load product into form
  const handleEdit = (product) => {
    setForm({ name: product.name, quantity: product.quantity, price: product.price });
    setEditingId(product.id);
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/${id}`);
      setStatus('Product deleted successfully');
      fetchProducts();
    } catch (err) {
      setStatus('Delete failed');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>📦 Inventory Management</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input name="name" value={form.name} placeholder="Name" type="text" onChange={handleChange} required />
        <input name="quantity" value={form.quantity} placeholder="Quantity" type="number" onChange={handleChange} required />
        <input name="price" value={form.price} placeholder="Price" type="number" onChange={handleChange} required />
        <button type="submit">{editingId ? '🔄 Update' : '➕ Add'} Product</button>
      </form>

      {status && <p><strong>Status:</strong> {status}</p>}

      <h2>🧾 Product List</h2>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(prod => (
              <tr key={prod.id}>
                <td>{prod.name}</td>
                <td>{prod.quantity}</td>
                <td>{prod.price}</td>
                <td>
                  <button onClick={() => handleEdit(prod)}>✏️ Edit</button>
                  <button onClick={() => handleDelete(prod.id)} style={{ marginLeft: '1rem' }}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
