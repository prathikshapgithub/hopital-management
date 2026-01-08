import React, { useEffect, useState } from "react";
import { fetchLibraryBooks, deleteLibraryBook } from "../../../apis/collegeApi";
import { FaTrash } from "react-icons/fa";

function LibraryInventoryList({ refresh }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadBooks = () => {
    setLoading(true);
    fetchLibraryBooks()
      .then(res => {
        setBooks(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setBooks([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBooks();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteLibraryBook(id);
      loadBooks();
    } catch (error) {
      // handle error
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 10,
        padding: "1.5rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        marginBottom: "2rem"
      }}
    >
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Library Inventory</div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={{ padding: "0.75rem" }}>#</th>
              <th style={{ padding: "0.75rem" }}>Title</th>
              <th style={{ padding: "0.75rem" }}>Author</th>
              <th style={{ padding: "0.75rem" }}>ISBN</th>
              <th style={{ padding: "0.75rem" }}>Quantity</th>
              <th style={{ padding: "0.75rem" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "2rem" }}>
                  Loading...
                </td>
              </tr>
            ) : books.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "2rem" }}>
                  No books found.
                </td>
              </tr>
            ) : (
              books.map((book, idx) => (
                <tr key={book._id}>
                  <td style={{ padding: "0.75rem" }}>{idx + 1}</td>
                  <td style={{ padding: "0.75rem" }}>{book.title}</td>
                  <td style={{ padding: "0.75rem" }}>{book.author}</td>
                  <td style={{ padding: "0.75rem" }}>{book.isbn}</td>
                  <td style={{ padding: "0.75rem" }}>{book.quantity}</td>
                  <td style={{ padding: "0.75rem" }}>
                    <button
                      style={{
                        background: "#fff",
                        border: "1px solid #d1d5db",
                        borderRadius: 5,
                        padding: "0.3rem 0.5rem",
                        cursor: "pointer",
                      }}
                      title="Delete"
                      onClick={() => handleDelete(book._id)}
                      disabled={deleteLoading === book._id}
                    >
                      {deleteLoading === book._id ? (
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      ) : (
                        <FaTrash color="#ef4444" />
                      )}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LibraryInventoryList;