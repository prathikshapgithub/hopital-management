import React, { useState } from "react";
import { addLibraryBook } from "../../../apis/collegeApi";

function LibraryInventoryForm({ onSuccess, onCancel, showCancel }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    quantity: "",
    category: "",
    subCategory: "",
    publisher: "",
    edition: "",
    yearOfPublication: "",
    location: "",
    price: "",
    description: "",
    coverImage: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const value = e.target.type === 'number' ? 
      (e.target.value === '' ? '' : Number(e.target.value)) : 
      e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await addLibraryBook({
        ...form,
        availableQuantity: form.quantity
      });
      setForm({
        title: "", author: "", isbn: "", quantity: "",
        category: "", subCategory: "", publisher: "",
        edition: "", yearOfPublication: "", location: "",
        price: "", description: "", coverImage: ""
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Error adding book:", err);
      // You should handle the error appropriately here
    }
    setLoading(false);
  };

  const categories = [
    "Textbook", "Reference", "Fiction", "Non-Fiction",
    "Journal", "Magazine", "Research Paper", "Other"
  ];

  return (
    <form onSubmit={handleSubmit} style={{ background: '#f8fafc', borderRadius: 12, padding: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e0e7ef', maxWidth: 900, margin: '0 auto' }}>
      {/* Section Header */}
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontWeight: 700, fontSize: '1.4rem', color: '#2563eb', marginBottom: 4 }}>Add New Book</h2>
        <div style={{ color: '#64748b', fontSize: '1rem' }}>Fill in the details below to add a book to the library inventory.</div>
      </div>
      {/* Book Details Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.2rem', marginBottom: 24 }}>
        <div>
          <label style={labelStyle}>Book Title *</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} required style={inputStyle} placeholder="Book Title" />
        </div>
        <div>
          <label style={labelStyle}>Author *</label>
          <input type="text" name="author" value={form.author} onChange={handleChange} required style={inputStyle} placeholder="Author" />
        </div>
        <div>
          <label style={labelStyle}>ISBN *</label>
          <input type="text" name="isbn" value={form.isbn} onChange={handleChange} required style={inputStyle} placeholder="ISBN" />
          <div style={helperStyle}>e.g., 978-3-16-148410-0</div>
        </div>
        <div>
          <label style={labelStyle}>Category *</label>
          <select name="category" value={form.category} onChange={handleChange} required style={inputStyle}>
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Sub Category</label>
          <input type="text" name="subCategory" value={form.subCategory} onChange={handleChange} style={inputStyle} placeholder="Sub Category" />
        </div>
        <div>
          <label style={labelStyle}>Publisher *</label>
          <input type="text" name="publisher" value={form.publisher} onChange={handleChange} required style={inputStyle} placeholder="Publisher" />
        </div>
        <div>
          <label style={labelStyle}>Quantity *</label>
          <input type="number" name="quantity" value={form.quantity} onChange={handleChange} required min={1} style={inputStyle} placeholder="Quantity" />
        </div>
        <div>
          <label style={labelStyle}>Shelf/Row Location *</label>
          <input type="text" name="location" value={form.location} onChange={handleChange} required style={inputStyle} placeholder="Shelf/Row Location" />
        </div>
        <div>
          <label style={labelStyle}>Price</label>
          <input type="number" name="price" value={form.price} onChange={handleChange} style={inputStyle} placeholder="Price" />
        </div>
        <div>
          <label style={labelStyle}>Edition</label>
          <input type="text" name="edition" value={form.edition} onChange={handleChange} style={inputStyle} placeholder="Edition" />
        </div>
        <div>
          <label style={labelStyle}>Year of Publication</label>
          <input type="number" name="yearOfPublication" value={form.yearOfPublication} onChange={handleChange} min={1800} max={new Date().getFullYear()} style={inputStyle} placeholder="Year" />
        </div>
      </div>
      {/* Description and Cover */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.2rem', marginBottom: 24 }}>
        <div>
          <label style={labelStyle}>Book Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }} placeholder="Book Description" />
        </div>
        <div>
          <label style={labelStyle}>Cover Image URL</label>
          <input type="url" name="coverImage" value={form.coverImage} onChange={handleChange} style={inputStyle} placeholder="Paste image URL" />
          <div style={helperStyle}>Optional. Paste a direct image link.</div>
          {form.coverImage && (
            <img src={form.coverImage} alt="cover preview" style={{ marginTop: 8, width: 60, height: 80, objectFit: 'cover', borderRadius: 4, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }} />
          )}
        </div>
      </div>
      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
        <button type="submit" disabled={loading} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, padding: '0.7rem 2.2rem', fontWeight: 600, fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          {loading ? 'Adding...' : 'Add Book'}
        </button>
        {showCancel && (
          <button type="button" onClick={onCancel} style={{ background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: 6, padding: '0.7rem 2.2rem', fontWeight: 600, fontSize: '1.1rem', cursor: 'pointer' }}>Cancel</button>
        )}
      </div>
    </form>
  );
}

const labelStyle = { fontWeight: 600, marginBottom: 6, display: 'block', color: '#374151', fontSize: '1rem' };
const inputStyle = { width: '100%', padding: '0.7rem 1rem', borderRadius: 6, border: '1px solid #d1d5db', fontSize: '1rem', background: '#fff' };
const helperStyle = { color: '#64748b', fontSize: '0.92rem', marginTop: 2 };

export default LibraryInventoryForm;