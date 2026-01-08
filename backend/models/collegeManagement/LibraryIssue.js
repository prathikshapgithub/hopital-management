import mongoose from "mongoose";

const libraryIssueSchema = new mongoose.Schema({
  book: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LibraryBook',
    required: true 
  },
  student: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true 
  },
  issueDate: { type: Date, required: true, default: Date.now },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date },
  status: { 
    type: String,
    enum: ['issued', 'returned', 'overdue', 'lost'],
    default: 'issued'
  },
  renewalCount: { type: Number, default: 0 },
  renewalHistory: [{
    renewedDate: { type: Date },
    previousDueDate: { type: Date },
    newDueDate: { type: Date }
  }],
  fineAmount: { type: Number, default: 0 },
  remarks: { type: String },
  issuedBy: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true 
  },
  returnedTo: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  bookCondition: {
    atIssue: { type: String, enum: ['new', 'good', 'fair', 'poor'], required: true },
    atReturn: { type: String, enum: ['good', 'fair', 'poor', 'damaged', 'lost'] }
  }
});

// Update status based on due date
libraryIssueSchema.methods.updateStatus = function() {
  const today = new Date();
  if (this.returnDate) {
    this.status = 'returned';
  } else if (today > this.dueDate) {
    this.status = 'overdue';
  }
  return this.save();
};

// Calculate fine amount
libraryIssueSchema.methods.calculateFine = function(finePerDay = 10) {
  if (this.status === 'returned' || this.status === 'issued') return 0;
  
  const today = new Date();
  const dueDate = new Date(this.dueDate);
  const daysOverdue = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
  
  return Math.max(0, daysOverdue * finePerDay);
};

export default mongoose.model("LibraryIssue", libraryIssueSchema);