import React, { useState, useEffect } from 'react';
import { fetchLibraryBooks as getLibraryBooks } from '../../../apis/collegeApi';
import LibraryInventoryForm from './LibraryInventoryForm';

function InventorySection() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    searchTerm: '',
    category: '',
    availability: '',
    sortBy: 'title'
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await getLibraryBooks();
      setBooks(response.data);
    } catch (error) {
      setToast({ type: 'error', message: 'Error fetching books.' });
    }
    setLoading(false);
  };

  const handleSearchChange = (e) => {
    setSearchFilters({ ...searchFilters, [e.target.name]: e.target.value });
  };

  const filteredBooks = books.filter(book => {
    const searchLower = searchFilters.searchTerm.toLowerCase();
    const matchesSearch = 
      book.title.toLowerCase().includes(searchLower) ||
      book.author.toLowerCase().includes(searchLower) ||
      book.isbn.toLowerCase().includes(searchLower) ||
      book.publisher.toLowerCase().includes(searchLower);
    const matchesCategory = !searchFilters.category || book.category === searchFilters.category;
    const matchesAvailability = !searchFilters.availability || book.status === searchFilters.availability;
    return matchesSearch && matchesCategory && matchesAvailability;
  }).sort((a, b) => {
    switch (searchFilters.sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'author':
        return a.author.localeCompare(b.author);
      case 'category':
        return a.category.localeCompare(b.category);
      case 'availability':
        return (b.availableQuantity / b.quantity) - (a.availableQuantity / a.quantity);
      default:
        return 0;
    }
  });

  const categories = ["Textbook", "Reference", "Fiction", "Non-Fiction", "Journal", "Magazine", "Research Paper", "Other"];
  const availabilityOptions = ["available", "partially_available", "not_available"];
  const sortOptions = [
    { value: 'title', label: 'Title' },
    { value: 'author', label: 'Author' },
    { value: 'category', label: 'Category' },
    { value: 'availability', label: 'Availability' }
  ];

  return (
    <div style={{ maxWidth: 1300, margin: '0 auto', padding: '2rem 0' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '2.2rem', marginBottom: 0 }}>Library Inventory</h1>
          <div style={{ color: '#6b7280', fontSize: '1.1rem' }}>
            Manage books and inventory
          </div>
        </div>
        <button
          style={{
            background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', display: showAddForm ? 'none' : 'block'
          }}
          onClick={() => setShowAddForm(true)}
        >
          + Add Book
        </button>
      </div>
      {/* Add Book Form */}
      {showAddForm && (
        <div style={{ marginBottom: '2rem' }}>
          <LibraryInventoryForm
            onSuccess={() => {
              fetchBooks();
              setShowAddForm(false);
              setToast({ type: 'success', message: 'Book added successfully!' });
            }}
            onCancel={() => setShowAddForm(false)}
            showCancel
          />
        </div>
      )}
      {/* Search and Filters */}
      <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 8, marginBottom: '1.5rem', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
          <div>
            <input
              type="text"
              name="searchTerm"
              value={searchFilters.searchTerm}
              onChange={handleSearchChange}
              placeholder="Search books..."
              style={{ width: '100%', padding: '0.7rem 1rem', borderRadius: 6, border: '1px solid #d1d5db', fontSize: '1rem' }}
            />
          </div>
          <div>
            <select
              name="category"
              value={searchFilters.category}
              onChange={handleSearchChange}
              style={{ width: '100%', padding: '0.7rem 1rem', borderRadius: 6, border: '1px solid #d1d5db', fontSize: '1rem' }}
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <select
              name="availability"
              value={searchFilters.availability}
              onChange={handleSearchChange}
              style={{ width: '100%', padding: '0.7rem 1rem', borderRadius: 6, border: '1px solid #d1d5db', fontSize: '1rem' }}
            >
              <option value="">All Availability</option>
              {availabilityOptions.map(option => (
                <option key={option} value={option}>
                  {option.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <select
              name="sortBy"
              value={searchFilters.sortBy}
              onChange={handleSearchChange}
              style={{ width: '100%', padding: '0.7rem 1rem', borderRadius: 6, border: '1px solid #d1d5db', fontSize: '1rem' }}
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {/* Books Table */}
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ minWidth: 900, width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f1f5f9' }}>
              <tr>
                <th style={thStyle}>Cover</th>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Author</th>
                <th style={thStyle}>Category</th>
                <th style={thStyle}>ISBN</th>
                <th style={thStyle}>Location</th>
                <th style={thStyle}>Available</th>
                <th style={thStyle}>Total</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="9" style={tdCenterStyle}>Loading...</td></tr>
              ) : filteredBooks.length === 0 ? (
                <tr><td colSpan="9" style={tdCenterStyle}>No books found</td></tr>
              ) : (
                filteredBooks.map((book) => (
                  <tr key={book._id} style={{ background: '#fff', borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                    <td style={tdStyle}>
                      {book.coverImage ? (
                        <img src={book.coverImage} alt={book.title} style={{ height: 48, width: 36, objectFit: 'cover', borderRadius: 4, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }} />
                      ) : (
                        <div style={{ height: 48, width: 36, background: '#e5e7eb', borderRadius: 4 }} />
                      )}
                    </td>
                    <td style={tdStyle}><span style={{ fontWeight: 600 }}>{book.title}</span></td>
                    <td style={tdStyle}>{book.author}</td>
                    <td style={tdStyle}>{book.category}</td>
                    <td style={tdStyle}>{book.isbn}</td>
                    <td style={tdStyle}>{book.location}</td>
                    <td style={tdStyle}>{book.availableQuantity}</td>
                    <td style={tdStyle}>{book.quantity}</td>
                    <td style={tdStyle}>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.2rem 0.7rem',
                        borderRadius: 6,
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        background: book.status === 'available' ? '#dcfce7' : book.status === 'partially_available' ? '#fef9c3' : '#fee2e2',
                        color: book.status === 'available' ? '#15803d' : book.status === 'partially_available' ? '#b45309' : '#b91c1c',
                      }}>{book.status.replace('_', ' ').toUpperCase()}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 1000, background: toast.type === 'success' ? '#22c55e' : '#ef4444', color: '#fff', padding: '1rem 2rem', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.12)', fontWeight: 600 }}>
          {toast.message}
          <button style={{ marginLeft: 16, background: 'transparent', border: 'none', color: '#fff', fontWeight: 700, cursor: 'pointer' }} onClick={() => setToast(null)}>×</button>
        </div>
      )}
    </div>
  );
}

const thStyle = { padding: '0.75rem', textAlign: 'left', fontWeight: 700, color: '#64748b', fontSize: '0.95rem', background: '#f1f5f9', letterSpacing: 0.5 };
const tdStyle = { padding: '0.75rem', fontSize: '1rem', color: '#374151', verticalAlign: 'middle' };
const tdCenterStyle = { ...tdStyle, textAlign: 'center', color: '#64748b' };

export default InventorySection;