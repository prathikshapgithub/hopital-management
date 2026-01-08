import React, { useState, useEffect } from 'react';
import { supportApi } from '../../apis/supportApi';

function SupportTicketDashboard() {
    const [tickets, setTickets] = useState([]);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({});
    const [filters, setFilters] = useState({
        status: '',
        priority: '',
        category: ''
    });
    const [replyMessage, setReplyMessage] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchTickets();
        fetchStats();
    }, [filters]);

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const response = await supportApi.getAllTickets(filters);
            setTickets(response.tickets);
        } catch (error) {
            console.error('Error fetching tickets:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await supportApi.getTicketStats();
            setStats(response);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleStatusUpdate = async (ticketId, newStatus, message) => {
        try {
            setIsUpdating(true);
            await supportApi.updateTicketStatus(ticketId, {
                status: newStatus,
                message: message
            });
            
            // Refresh tickets
            await fetchTickets();
            setSelectedTicket(null);
            setReplyMessage('');
        } catch (error) {
            console.error('Error updating ticket:', error);
        } finally {
            setIsUpdating(false);
        }
    };

    const handleReply = async () => {
        if (!selectedTicket || !replyMessage.trim()) return;

        try {
            setIsUpdating(true);
            await supportApi.updateTicketStatus(selectedTicket.ticketId, {
                message: replyMessage
            });
            
            setReplyMessage('');
            await fetchTickets();
        } catch (error) {
            console.error('Error sending reply:', error);
        } finally {
            setIsUpdating(false);
        }
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'Open': return 'badge bg-warning';
            case 'In Progress': return 'badge bg-info';
            case 'Resolved': return 'badge bg-success';
            case 'Closed': return 'badge bg-secondary';
            default: return 'badge bg-light text-dark';
        }
    };

    const getPriorityBadgeClass = (priority) => {
        switch (priority) {
            case 'Critical': return 'badge bg-danger';
            case 'High': return 'badge bg-warning';
            case 'Medium': return 'badge bg-info';
            case 'Low': return 'badge bg-success';
            default: return 'badge bg-light text-dark';
        }
    };

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <h2 className="mb-4">Support Ticket Dashboard</h2>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="row mb-4">
                <div className="col-md-3">
                    <div className="card bg-primary text-white">
                        <div className="card-body">
                            <h5 className="card-title">Total Tickets</h5>
                            <h3>{stats.summary?.total || 0}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-warning text-white">
                        <div className="card-body">
                            <h5 className="card-title">Open Tickets</h5>
                            <h3>{stats.summary?.open || 0}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-success text-white">
                        <div className="card-body">
                            <h5 className="card-title">Resolved Today</h5>
                            <h3>{stats.summary?.resolvedToday || 0}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-info text-white">
                        <div className="card-body">
                            <h5 className="card-title">Avg Response Time</h5>
                            <h3>2.5 hrs</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="row mb-4">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-3">
                                    <label className="form-label">Status</label>
                                    <select
                                        className="form-select"
                                        name="status"
                                        value={filters.status}
                                        onChange={handleFilterChange}
                                    >
                                        <option value="">All Status</option>
                                        <option value="Open">Open</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Resolved">Resolved</option>
                                        <option value="Closed">Closed</option>
                                    </select>
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Priority</label>
                                    <select
                                        className="form-select"
                                        name="priority"
                                        value={filters.priority}
                                        onChange={handleFilterChange}
                                    >
                                        <option value="">All Priorities</option>
                                        <option value="Critical">Critical</option>
                                        <option value="High">High</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Low">Low</option>
                                    </select>
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Category</label>
                                    <select
                                        className="form-select"
                                        name="category"
                                        value={filters.category}
                                        onChange={handleFilterChange}
                                    >
                                        <option value="">All Categories</option>
                                        <option value="Technical">Technical</option>
                                        <option value="Academic">Academic</option>
                                        <option value="Administrative">Administrative</option>
                                        <option value="Financial">Financial</option>
                                        <option value="Hostel">Hostel</option>
                                        <option value="Library">Library</option>
                                        <option value="General">General</option>
                                    </select>
                                </div>
                                <div className="col-md-3 d-flex align-items-end">
                                    <button
                                        className="btn btn-outline-secondary"
                                        onClick={() => setFilters({ status: '', priority: '', category: '' })}
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tickets List */}
            <div className="row">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header">
                            <h5 className="mb-0">Support Tickets</h5>
                        </div>
                        <div className="card-body" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                            {loading ? (
                                <div className="text-center">
                                    <div className="spinner-border" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                            ) : tickets.length === 0 ? (
                                <p className="text-muted text-center">No tickets found</p>
                            ) : (
                                tickets.map(ticket => (
                                    <div
                                        key={ticket._id}
                                        className={`card mb-2 cursor-pointer ${selectedTicket?._id === ticket._id ? 'border-primary' : ''}`}
                                        onClick={() => setSelectedTicket(ticket)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="card-body p-3">
                                            <div className="d-flex justify-content-between align-items-start">
                                                <div>
                                                    <h6 className="mb-1">{ticket.subject}</h6>
                                                    <p className="text-muted mb-1 small">
                                                        {ticket.user.name} ({ticket.user.email})
                                                    </p>
                                                    <p className="text-muted mb-0 small">
                                                        {new Date(ticket.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <div className="text-end">
                                                    <span className={getStatusBadgeClass(ticket.status)}>
                                                        {ticket.status}
                                                    </span>
                                                    <br />
                                                    <span className={getPriorityBadgeClass(ticket.priority)}>
                                                        {ticket.priority}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Ticket Details */}
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header">
                            <h5 className="mb-0">Ticket Details</h5>
                        </div>
                        <div className="card-body">
                            {selectedTicket ? (
                                <div>
                                    <div className="mb-3">
                                        <h6>Ticket ID: {selectedTicket.ticketId}</h6>
                                        <h5>{selectedTicket.subject}</h5>
                                        <div className="mb-2">
                                            <span className={getStatusBadgeClass(selectedTicket.status)}>
                                                {selectedTicket.status}
                                            </span>
                                            <span className={getPriorityBadgeClass(selectedTicket.priority)}>
                                                {selectedTicket.priority}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <h6>User Information</h6>
                                        <p className="mb-1"><strong>Name:</strong> {selectedTicket.user.name}</p>
                                        <p className="mb-1"><strong>Email:</strong> {selectedTicket.user.email}</p>
                                        {selectedTicket.user.rollNumber && (
                                            <p className="mb-1"><strong>Roll Number:</strong> {selectedTicket.user.rollNumber}</p>
                                        )}
                                        {selectedTicket.user.department && (
                                            <p className="mb-1"><strong>Department:</strong> {selectedTicket.user.department}</p>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <h6>Description</h6>
                                        <p>{selectedTicket.description}</p>
                                    </div>

                                    <div className="mb-3">
                                        <h6>Email Thread</h6>
                                        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                                            {selectedTicket.emailThread?.map((email, index) => (
                                                <div key={index} className="border-bottom pb-2 mb-2">
                                                    <small className="text-muted">
                                                        {new Date(email.timestamp).toLocaleString()}
                                                    </small>
                                                    <p className="mb-1 small">
                                                        <strong>{email.isIncoming ? 'From:' : 'To:'}</strong> {email.isIncoming ? email.from : email.to}
                                                    </p>
                                                    <p className="mb-0 small">{email.body}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Quick Actions */}
                                    <div className="mb-3">
                                        <h6>Quick Actions</h6>
                                        <div className="d-flex gap-2 mb-2">
                                            <button
                                                className="btn btn-sm btn-outline-primary"
                                                onClick={() => handleStatusUpdate(selectedTicket.ticketId, 'In Progress', 'We are working on your request.')}
                                                disabled={isUpdating}
                                            >
                                                Mark In Progress
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-success"
                                                onClick={() => handleStatusUpdate(selectedTicket.ticketId, 'Resolved', 'Your issue has been resolved.')}
                                                disabled={isUpdating}
                                            >
                                                Mark Resolved
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => handleStatusUpdate(selectedTicket.ticketId, 'Closed', 'Ticket closed.')}
                                                disabled={isUpdating}
                                            >
                                                Close Ticket
                                            </button>
                                        </div>
                                    </div>

                                    {/* Reply Form */}
                                    <div className="mb-3">
                                        <h6>Send Reply</h6>
                                        <textarea
                                            className="form-control mb-2"
                                            rows="3"
                                            placeholder="Type your reply..."
                                            value={replyMessage}
                                            onChange={(e) => setReplyMessage(e.target.value)}
                                        />
                                        <button
                                            className="btn btn-primary"
                                            onClick={handleReply}
                                            disabled={!replyMessage.trim() || isUpdating}
                                        >
                                            {isUpdating ? 'Sending...' : 'Send Reply'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-muted text-center">Select a ticket to view details</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SupportTicketDashboard; 