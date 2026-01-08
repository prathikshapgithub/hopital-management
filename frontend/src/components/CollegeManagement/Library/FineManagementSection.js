import React, { useState, useEffect } from 'react';
import {
  fetchFines as getLibraryFines,
  addFine as addLibraryFine,
  updateFeePayment as updateFinePayment,
  deleteFine as waiveFine
} from '../../../apis/collegeApi';

function FineManagementSection() {
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedFine, setSelectedFine] = useState(null);
  const [fineForm, setFineForm] = useState({
    student: '',
    book: '',
    issue: '',
    amount: '',
    fineType: 'overdue',
    reason: ''
  });
  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    paymentMethod: 'cash',
    transactionId: '',
    remarks: ''
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchFines();
  }, []);

  const fetchFines = async () => {
    setLoading(true);
    try {
      const response = await getLibraryFines();
      setFines(response.data);
    } catch (error) {
      setToast({ type: 'error', message: 'Error fetching fines.' });
    }
    setLoading(false);
  };

  const handleFineSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addLibraryFine(fineForm);
      setFineForm({ student: '', book: '', issue: '', amount: '', fineType: 'overdue', reason: '' });
      setShowAddForm(false);
      setToast({ type: 'success', message: 'Fine added successfully!' });
      fetchFines();
    } catch (error) {
      setToast({ type: 'error', message: 'Error adding fine.' });
    }
    setLoading(false);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateFinePayment(selectedFine._id, paymentForm);
      setPaymentForm({ amount: '', paymentMethod: 'cash', transactionId: '', remarks: '' });
      setSelectedFine(null);
      setToast({ type: 'success', message: 'Payment recorded!' });
      fetchFines();
    } catch (error) {
      setToast({ type: 'error', message: 'Error updating payment.' });
    }
    setLoading(false);
  };

  const handleWaiveFine = async (fineId, reason) => {
    setLoading(true);
    try {
      await waiveFine(fineId, { reason });
      setToast({ type: 'success', message: 'Fine waived!' });
      fetchFines();
    } catch (error) {
      setToast({ type: 'error', message: 'Error waiving fine.' });
    }
    setLoading(false);
  };

  const fineTypes = ['overdue', 'damage', 'lost', 'other'];
  const paymentMethods = ['cash', 'online', 'card'];

  return (
    <div style={{ maxWidth: 1300, margin: '0 auto', padding: '2rem 0' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '2.2rem', marginBottom: 0 }}>Fine Management</h1>
          <div style={{ color: '#6b7280', fontSize: '1.1rem' }}>
            Manage fines for late returns
          </div>
        </div>
        <button
          style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', display: showAddForm ? 'none' : 'block' }}
          onClick={() => setShowAddForm(true)}
        >
          + Add Fine
        </button>
      </div>
      {/* Add Fine Form */}
      {showAddForm && (
        <div style={{ background: '#fee2e2', borderRadius: 10, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #fecaca' }}>
          <div style={{ fontWeight: 600, fontSize: '1.2rem', color: '#ef4444', marginBottom: '1rem' }}>
            Add New Fine
          </div>
          <form onSubmit={handleFineSubmit} style={{ width: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: 16 }}>
              <input type="text" placeholder="Student ID" value={fineForm.student} onChange={e => setFineForm({ ...fineForm, student: e.target.value })} required style={inputStyle} />
              <input type="text" placeholder="Book ID" value={fineForm.book} onChange={e => setFineForm({ ...fineForm, book: e.target.value })} required style={inputStyle} />
              <input type="text" placeholder="Issue ID" value={fineForm.issue} onChange={e => setFineForm({ ...fineForm, issue: e.target.value })} required style={inputStyle} />
              <input type="number" placeholder="Fine Amount" value={fineForm.amount} onChange={e => setFineForm({ ...fineForm, amount: e.target.value })} required min="0" style={inputStyle} />
              <select value={fineForm.fineType} onChange={e => setFineForm({ ...fineForm, fineType: e.target.value })} required style={inputStyle}>
                {fineTypes.map(type => (
                  <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                ))}
              </select>
              <textarea placeholder="Reason" value={fineForm.reason} onChange={e => setFineForm({ ...fineForm, reason: e.target.value })} required style={{ ...inputStyle, resize: 'vertical' }} />
            </div>
            <button type="submit" disabled={loading} style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              {loading ? 'Adding...' : 'Add Fine'}
            </button>
          </form>
        </div>
      )}
      {/* Payment Modal */}
      {selectedFine && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 10, padding: '2rem', minWidth: 350, maxWidth: 400, boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
            <div style={{ fontWeight: 600, fontSize: '1.2rem', color: '#22c55e', marginBottom: '1rem' }}>Record Payment</div>
            <form onSubmit={handlePaymentSubmit} style={{ width: '100%' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: 16 }}>
                <div>
                  <label style={labelStyle}>Amount</label>
                  <input type="number" min="0" max={selectedFine.amount - (selectedFine.paidAmount || 0)} value={paymentForm.amount} onChange={e => setPaymentForm({ ...paymentForm, amount: e.target.value })} required style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Payment Method</label>
                  <select value={paymentForm.paymentMethod} onChange={e => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value })} required style={inputStyle}>
                    {paymentMethods.map(method => (
                      <option key={method} value={method}>{method.charAt(0).toUpperCase() + method.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Transaction ID</label>
                  <input type="text" value={paymentForm.transactionId} onChange={e => setPaymentForm({ ...paymentForm, transactionId: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Remarks</label>
                  <textarea value={paymentForm.remarks} onChange={e => setPaymentForm({ ...paymentForm, remarks: e.target.value })} style={{ ...inputStyle, resize: 'vertical' }} rows={2} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                <button type="button" onClick={() => setSelectedFine(null)} style={{ background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: 6, padding: '0.6rem 1.2rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" disabled={loading} style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '0.6rem 1.2rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>{loading ? 'Processing...' : 'Record Payment'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Fines Table */}
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ minWidth: 900, width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f1f5f9' }}>
              <tr>
                <th style={thStyle}>Student</th>
                <th style={thStyle}>Book</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Amount</th>
                <th style={thStyle}>Paid</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" style={tdCenterStyle}>Loading...</td></tr>
              ) : fines.length === 0 ? (
                <tr><td colSpan="7" style={tdCenterStyle}>No fines found</td></tr>
              ) : (
                fines.map((fine) => (
                  <tr key={fine._id} style={{ background: '#fff', borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                    <td style={tdStyle}>{fine.student}</td>
                    <td style={tdStyle}>{fine.book}</td>
                    <td style={tdStyle}>{fine.fineType}</td>
                    <td style={tdStyle}>{fine.amount}</td>
                    <td style={tdStyle}>{fine.paidAmount || 0}</td>
                    <td style={tdStyle}>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.2rem 0.7rem',
                        borderRadius: 6,
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        background: fine.status === 'PAID' ? '#dcfce7' : fine.status === 'WAIVED' ? '#fef9c3' : '#fee2e2',
                        color: fine.status === 'PAID' ? '#15803d' : fine.status === 'WAIVED' ? '#b45309' : '#b91c1c',
                      }}>{fine.status || 'UNPAID'}</span>
                    </td>
                    <td style={tdStyle}>
                      {fine.status !== 'PAID' && fine.status !== 'WAIVED' && (
                        <button onClick={() => setSelectedFine(fine)} style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '0.4rem 1rem', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer', marginRight: 8 }}>Pay</button>
                      )}
                      {fine.status !== 'WAIVED' && (
                        <button onClick={() => handleWaiveFine(fine._id, 'Waived by admin')} style={{ background: '#f59e42', color: '#fff', border: 'none', borderRadius: 6, padding: '0.4rem 1rem', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer' }}>Waive</button>
                      )}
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

export default FineManagementSection;