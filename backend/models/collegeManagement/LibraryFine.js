import mongoose from "mongoose";

const libraryFineSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student',
    required: true 
  },
  book: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'LibraryBook',
    required: true 
  },
  issue: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LibraryIssue',
    required: true
  },
  amount: { type: Number, required: true },
  fineType: {
    type: String,
    enum: ['overdue', 'damage', 'lost', 'other'],
    required: true
  },
  reason: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'partially_paid', 'paid', 'waived'],
    default: 'pending'
  },
  paidAmount: { type: Number, default: 0 },
  payments: [{
    amount: { type: Number, required: true },
    paymentDate: { type: Date, required: true },
    paymentMethod: { 
      type: String,
      enum: ['cash', 'online', 'card'],
      required: true
    },
    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true
    },
    transactionId: { type: String },
    remarks: { type: String }
  }],
  waiveReason: { type: String },
  waivedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  waivedAt: { type: Date },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  createdAt: { type: Date, default: Date.now },
  lastUpdated: { type: Date, default: Date.now }
});

// Update status based on payments
libraryFineSchema.pre('save', function(next) {
  if (this.paidAmount === 0 && this.status !== 'waived') {
    this.status = 'pending';
  } else if (this.paidAmount < this.amount && this.status !== 'waived') {
    this.status = 'partially_paid';
  } else if (this.paidAmount >= this.amount) {
    this.status = 'paid';
  }
  this.lastUpdated = Date.now();
  next();
});

// Method to add a payment
libraryFineSchema.methods.addPayment = function(paymentData) {
  this.payments.push(paymentData);
  this.paidAmount += paymentData.amount;
  return this.save();
};

// Method to waive the fine
libraryFineSchema.methods.waiveFine = function(adminId, reason) {
  this.status = 'waived';
  this.waivedBy = adminId;
  this.waiveReason = reason;
  this.waivedAt = Date.now();
  return this.save();
};

export default mongoose.model("LibraryFine", libraryFineSchema);