import React, { useState, useEffect } from 'react';
import { fetchIssueRecords as getLibraryIssues } from '../../../apis/collegeApi';
import { issueBook, returnBook } from '../../../apis/collegeApi';

function IssueReturnSection() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [issueForm, setIssueForm] = useState({
    student: '',
    book: '',
    dueDate: '',
    bookCondition: 'good'
  });
  const [returnForm, setReturnForm] = useState({
    issueId: '',
    bookCondition: 'good',
    remarks: ''
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    setLoading(true);
    try {
      const response = await getLibraryIssues();
      setIssues(response.data);
    } catch (error) {
      setToast({ type: 'error', message: 'Error fetching issues.' });
    }
    setLoading(false);
  };

  const handleIssueSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await issueBook(issueForm);
      setIssueForm({ student: '', book: '', dueDate: '', bookCondition: 'good' });
      setShowIssueForm(false);
      setToast({ type: 'success', message: 'Book issued successfully!' });
      fetchIssues();
    } catch (error) {
      setToast({ type: 'error', message: 'Error issuing book.' });
    }
    setLoading(false);
  };

  const handleReturnSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await returnBook(returnForm);
      setReturnForm({ issueId: '', bookCondition: 'good', remarks: '' });
      setShowReturnForm(false);
      setToast({ type: 'success', message: 'Book returned successfully!' });
      fetchIssues();
    } catch (error) {
      setToast({ type: 'error', message: 'Error returning book.' });
    }
    setLoading(false);
  };

  const bookConditions = ['new', 'good', 'fair', 'poor', 'damaged'];

  return (
    <div style={{ maxWidth: 1300, margin: '0 auto', padding: '2rem 0' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '2.2rem', marginBottom: 0 }}>Issue/Return Records</h1>
          <div style={{ color: '#6b7280', fontSize: '1.1rem' }}>
            Manage book issue and return
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
            onClick={() => setShowIssueForm(!showIssueForm)}
          >
            {showIssueForm ? 'Close Issue Form' : '+ Issue Book'}
          </button>
          <button
            style={{ background: '#f59e42', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
            onClick={() => setShowReturnForm(!showReturnForm)}
          >
            {showReturnForm ? 'Close Return Form' : '↩ Return Book'}
          </button>
        </div>
      </div>
      {/* Issue Book Form */}
      {showIssueForm && (
        <div style={{ background: '#dcfce7', borderRadius: 10, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #bbf7d0' }}>
          <div style={{ fontWeight: 600, fontSize: '1.2rem', color: '#22c55e', marginBottom: '1rem' }}>
            Issue Book
          </div>
          <form onSubmit={handleIssueSubmit} style={{ width: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>Student ID/Roll Number</label>
                <input type="text" value={issueForm.student} onChange={e => setIssueForm({ ...issueForm, student: e.target.value })} required style={inputStyle} placeholder="Enter student ID" />
              </div>
              <div>
                <label style={labelStyle}>Book ISBN/ID</label>
                <input type="text" value={issueForm.book} onChange={e => setIssueForm({ ...issueForm, book: e.target.value })} required style={inputStyle} placeholder="Enter book ISBN/ID" />
              </div>
              <div>
                <label style={labelStyle}>Due Date</label>
                <input type="date" value={issueForm.dueDate} onChange={e => setIssueForm({ ...issueForm, dueDate: e.target.value })} required min={new Date().toISOString().split('T')[0]} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Book Condition</label>
                <select value={issueForm.bookCondition} onChange={e => setIssueForm({ ...issueForm, bookCondition: e.target.value })} required style={inputStyle}>
                  {bookConditions.map(condition => (
                    <option key={condition} value={condition}>{condition.charAt(0).toUpperCase() + condition.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" disabled={loading} style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              {loading ? 'Processing...' : 'Issue Book'}
            </button>
          </form>
        </div>
      )}
      {/* Return Book Form */}
      {showReturnForm && (
        <div style={{ background: '#fef9c3', borderRadius: 10, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #fde68a' }}>
          <div style={{ fontWeight: 600, fontSize: '1.2rem', color: '#eab308', marginBottom: '1rem' }}>
            Return Book
          </div>
          <form onSubmit={handleReturnSubmit} style={{ width: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>Issue ID</label>
                <input type="text" value={returnForm.issueId} onChange={e => setReturnForm({ ...returnForm, issueId: e.target.value })} required style={inputStyle} placeholder="Enter issue ID" />
              </div>
              <div>
                <label style={labelStyle}>Book Condition</label>
                <select value={returnForm.bookCondition} onChange={e => setReturnForm({ ...returnForm, bookCondition: e.target.value })} required style={inputStyle}>
                  {bookConditions.map(condition => (
                    <option key={condition} value={condition}>{condition.charAt(0).toUpperCase() + condition.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Remarks</label>
                <textarea value={returnForm.remarks} onChange={e => setReturnForm({ ...returnForm, remarks: e.target.value })} style={{ ...inputStyle, resize: 'vertical' }} rows={3} placeholder="Any damages or notes?" />
              </div>
            </div>
            <button type="submit" disabled={loading} style={{ background: '#eab308', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              {loading ? 'Processing...' : 'Return Book'}
            </button>
          </form>
        </div>
      )}
      {/* Recent Issues Table */}
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ minWidth: 900, width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f1f5f9' }}>
              <tr>
                <th style={thStyle}>Issue ID</th>
                <th style={thStyle}>Student</th>
                <th style={thStyle}>Book</th>
                <th style={thStyle}>Issue Date</th>
                <th style={thStyle}>Due Date</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={tdCenterStyle}>Loading...</td></tr>
              ) : issues.length === 0 ? (
                <tr><td colSpan="6" style={tdCenterStyle}>No issues found</td></tr>
              ) : (
                issues.map((issue) => (
                  <tr key={issue._id} style={{ background: '#fff', borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                    <td style={tdStyle}>{issue._id}</td>
                    <td style={tdStyle}>{issue.student}</td>
                    <td style={tdStyle}>{issue.book}</td>
                    <td style={tdStyle}>{issue.issueDate ? new Date(issue.issueDate).toLocaleDateString() : '-'}</td>
                    <td style={tdStyle}>{issue.dueDate ? new Date(issue.dueDate).toLocaleDateString() : '-'}</td>
                    <td style={tdStyle}>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.2rem 0.7rem',
                        borderRadius: 6,
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        background: issue.status === 'returned' ? '#dcfce7' : issue.status === 'overdue' ? '#fee2e2' : '#fef9c3',
                        color: issue.status === 'returned' ? '#15803d' : issue.status === 'overdue' ? '#b91c1c' : '#b45309',
                      }}>{issue.status ? issue.status.toUpperCase() : 'ISSUED'}</span>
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

const labelStyle = { fontWeight: 500, marginBottom: 8, display: 'block', color: '#374151' };
const inputStyle = { width: '100%', padding: '0.7rem 1rem', borderRadius: 6, border: '1px solid #d1d5db', fontSize: '1rem' };
const thStyle = { padding: '0.75rem', textAlign: 'left', fontWeight: 700, color: '#64748b', fontSize: '0.95rem', background: '#f1f5f9', letterSpacing: 0.5 };
const tdStyle = { padding: '0.75rem', fontSize: '1rem', color: '#374151', verticalAlign: 'middle' };
const tdCenterStyle = { ...tdStyle, textAlign: 'center', color: '#64748b' };

export default IssueReturnSection;