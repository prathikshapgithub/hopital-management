import React, { useState } from 'react';
import Sidebar from './Student/StudentSideBar';
import { supportApi } from '../apis/supportApi';

function StudentHelpAndSupport() {
    const [showContactForm, setShowContactForm] = useState(false);
    const [contactForm, setContactForm] = useState({
        subject: '',
        description: '',
        category: 'General',
        priority: 'Medium'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const [userEmail, setUserEmail] = useState(''); // This would come from user context/authentication

    const handleContactFormChange = (e) => {
        const { name, value } = e.target;
        setContactForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmitTicket = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            // For demo purposes, using a sample email - in real app, get from user context
            const userEmail = 'student@example.com'; // This should come from authentication
            
            const ticketData = {
                ...contactForm,
                userEmail,
                userName: 'Student User', // This should come from user context
                userType: 'student'
            };

            const result = await supportApi.createTicket(ticketData);
            
            setSubmitMessage(`Ticket created successfully! Your ticket ID is: ${result.ticket.ticketId}`);
            setContactForm({
                subject: '',
                description: '',
                category: 'General',
                priority: 'Medium'
            });
            setShowContactForm(false);
        } catch (error) {
            setSubmitMessage('Failed to create ticket. Please try again.');
            console.error('Error creating ticket:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEmailSupport = () => {
        // Open default email client with pre-filled support email
        const subject = encodeURIComponent('Support Request - Student Portal');
        const body = encodeURIComponent(`Hi Support Team,

I need assistance with the following issue:

[Please describe your issue here]

Best regards,
[Your Name]`);
        
        window.open(`mailto:support@yourcollege.com?subject=${subject}&body=${body}`);
    };

    return (
        <div className="d-flex">
            <div>
                <Sidebar />
            </div>

            <div className="d-flex flex-column flex-grow-1" style={{ width: "40rem" }}>
                <h4 className="m-5 mt-4 mb-1 text-success">Help and Support</h4>
                <div className="m-4 mb-4 border-bottom border-3 rounded-5" />

                <div className="d-flex justify-content-center">
                    <div style={{ width: "40rem" }}>
                        <div className='text-center'>
                            <h4 className='text-success m-5 mt-2'>
                                How can we help you?
                            </h4>
                        </div>

                        {/* Contact Support Section */}
                        <div className="m-3 mb-4">
                            <div className="text-center mb-3">
                                <h5 className="text-primary">Need Help? Contact Support</h5>
                                <p className="text-muted">Choose your preferred way to get support</p>
                            </div>
                            
                            <div className="d-flex gap-3 justify-content-center">
                                <button 
                                    className="btn btn-outline-primary"
                                    onClick={() => setShowContactForm(true)}
                                >
                                    📝 Create Support Ticket
                                </button>
                                <button 
                                    className="btn btn-outline-success"
                                    onClick={handleEmailSupport}
                                >
                                    📧 Email Support
                                </button>
                            </div>
                        </div>

                        {/* Support Ticket Form */}
                        {showContactForm && (
                            <div className="m-3 mb-4">
                                <div className="card shadow">
                                    <div className="card-header bg-primary text-white">
                                        <h5 className="mb-0">Create Support Ticket</h5>
                                    </div>
                                    <div className="card-body">
                                        <form onSubmit={handleSubmitTicket}>
                                            <div className="mb-3">
                                                <label className="form-label">Subject *</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="subject"
                                                    value={contactForm.subject}
                                                    onChange={handleContactFormChange}
                                                    required
                                                    placeholder="Brief description of your issue"
                                                />
                                            </div>
                                            
                                            <div className="mb-3">
                                                <label className="form-label">Category</label>
                                                <select
                                                    className="form-select"
                                                    name="category"
                                                    value={contactForm.category}
                                                    onChange={handleContactFormChange}
                                                >
                                                    <option value="General">General</option>
                                                    <option value="Technical">Technical</option>
                                                    <option value="Academic">Academic</option>
                                                    <option value="Administrative">Administrative</option>
                                                    <option value="Financial">Financial</option>
                                                    <option value="Hostel">Hostel</option>
                                                    <option value="Library">Library</option>
                                                </select>
                                            </div>
                                            
                                            <div className="mb-3">
                                                <label className="form-label">Priority</label>
                                                <select
                                                    className="form-select"
                                                    name="priority"
                                                    value={contactForm.priority}
                                                    onChange={handleContactFormChange}
                                                >
                                                    <option value="Low">Low</option>
                                                    <option value="Medium">Medium</option>
                                                    <option value="High">High</option>
                                                    <option value="Critical">Critical</option>
                                                </select>
                                            </div>
                                            
                                            <div className="mb-3">
                                                <label className="form-label">Description *</label>
                                                <textarea
                                                    className="form-control"
                                                    name="description"
                                                    value={contactForm.description}
                                                    onChange={handleContactFormChange}
                                                    required
                                                    rows="4"
                                                    placeholder="Please provide detailed information about your issue..."
                                                />
                                            </div>
                                            
                                            <div className="d-flex gap-2">
                                                <button
                                                    type="submit"
                                                    className="btn btn-primary"
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting ? 'Creating...' : 'Submit Ticket'}
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-secondary"
                                                    onClick={() => setShowContactForm(false)}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Success/Error Message */}
                        {submitMessage && (
                            <div className={`alert ${submitMessage.includes('successfully') ? 'alert-success' : 'alert-danger'} m-3`}>
                                {submitMessage}
                            </div>
                        )}

                        {/* FAQ Section */}
                        <div className="faq-section m-3">
                            <h5 className="text-primary mb-3">Frequently Asked Questions</h5>
                            
                            <div className="text-left mb-3 shadow p-3 rounded">
                                <h6>How to view total attendance?</h6>
                                <p>To view your total attendance, check 'total lectures Attended' in your dashboard.</p>
                            </div>

                            <div className="text-left mb-3 shadow p-3 rounded">
                                <h6>How to logout?</h6>
                                <p>To logout, click on your profile and press logout.</p>
                            </div>

                            <div className="text-left mb-3 shadow p-3 rounded">
                                <h6>How to reset password?</h6>
                                <p>To reset your password, go to 'Manage Profile' and use the change password field.</p>
                            </div>

                            <div className="text-left mb-3 shadow p-3 rounded">
                                <h6>How to edit your details?</h6>
                                <p>To edit your details, go to 'Manage Profile' section.</p>
                            </div>

                            <div className="text-left mb-3 shadow p-3 rounded">
                                <h6>How to track support tickets?</h6>
                                <p>After creating a ticket, you'll receive a confirmation email with your ticket ID. You can reply to that email to add more information.</p>
                            </div>

                            <div className="text-left shadow p-3 rounded">
                                <h6>What information should I include in my support request?</h6>
                                <p>Please include: your student ID, detailed description of the issue, steps to reproduce the problem, and any error messages you see.</p>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="m-3 mt-4">
                            <div className="card bg-light">
                                <div className="card-body text-center">
                                    <h6 className="text-primary">Other Ways to Contact Us</h6>
                                    <p className="mb-2">
                                        <strong>Email:</strong> support@yourcollege.com<br/>
                                        <strong>Phone:</strong> +1-234-567-8900<br/>
                                        <strong>Office Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM
                                    </p>
                                    <small className="text-muted">
                                        For urgent matters, please call our support line directly.
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentHelpAndSupport;
