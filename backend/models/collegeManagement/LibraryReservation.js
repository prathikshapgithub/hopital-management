import mongoose from "mongoose";

const libraryReservationSchema = new mongoose.Schema({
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
  reservationDate: { type: Date, default: Date.now },
  validUntil: { type: Date, required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'expired', 'cancelled', 'issued'],
    default: 'pending'
  },
  priority: { type: Number, default: 0 }, // Higher number means higher priority
  notificationSent: { type: Boolean, default: false },
  notificationDate: { type: Date },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  approvalDate: { type: Date },
  rejectionReason: { type: String },
  cancelledBy: {
    type: String,
    enum: ['student', 'admin']
  },
  cancelledAt: { type: Date },
  remarks: { type: String }
});

// Method to approve reservation
libraryReservationSchema.methods.approve = function(adminId) {
  this.status = 'approved';
  this.approvedBy = adminId;
  this.approvalDate = Date.now();
  return this.save();
};

// Method to reject reservation
libraryReservationSchema.methods.reject = function(reason) {
  this.status = 'rejected';
  this.rejectionReason = reason;
  return this.save();
};

// Method to cancel reservation
libraryReservationSchema.methods.cancel = function(cancelledBy) {
  this.status = 'cancelled';
  this.cancelledBy = cancelledBy;
  this.cancelledAt = Date.now();
  return this.save();
};

// Method to mark as expired
libraryReservationSchema.methods.markExpired = function() {
  this.status = 'expired';
  return this.save();
};

// Method to mark as issued
libraryReservationSchema.methods.markIssued = function() {
  this.status = 'issued';
  return this.save();
};

// Check if reservation is valid
libraryReservationSchema.methods.isValid = function() {
  return this.status === 'approved' && new Date() <= this.validUntil;
};

export default mongoose.model("LibraryReservation", libraryReservationSchema); 