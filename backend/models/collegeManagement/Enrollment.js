import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
  // Basic Information
  studentName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  
  // Academic Information
  department: { type: mongoose.Schema.Types.ObjectId, ref: "CollegeDepartment", required: true },
  course: { type: String, required: true },
  academicYear: { type: String, required: true },
  enrollmentDate: { type: Date, default: Date.now },
  studentId: { type: String, required: true, unique: true },
  
  // Address Information
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    country: { type: String, default: "India" }
  },
  
  // Guardian Information
  guardian: {
    name: { type: String, required: true },
    relationship: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    occupation: { type: String }
  },
  
  // Fee Information
  feeStructure: {
    totalAmount: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    pendingAmount: { type: Number, default: 0 },
    lastPaymentDate: { type: Date },
    paymentStatus: { 
      type: String, 
      enum: ['Paid', 'Partial', 'Pending'], 
      default: 'Pending' 
    }
  },
  
  // Academic Status
  status: { 
    type: String, 
    enum: ['Active', 'Inactive', 'Graduated', 'Suspended'], 
    default: 'Active' 
  },
  
  // Additional Information
  previousInstitution: { type: String },
  achievements: [{ type: String }],
  notes: { type: String }
}, {
  timestamps: true
});

// Calculate pending amount before saving
enrollmentSchema.pre('save', function(next) {
  this.feeStructure.pendingAmount = this.feeStructure.totalAmount - this.feeStructure.paidAmount;
  
  // Update payment status based on amounts
  if (this.feeStructure.pendingAmount === 0) {
    this.feeStructure.paymentStatus = 'Paid';
  } else if (this.feeStructure.paidAmount > 0) {
    this.feeStructure.paymentStatus = 'Partial';
  } else {
    this.feeStructure.paymentStatus = 'Pending';
  }
  
  next();
});

export default mongoose.model("Enrollment", enrollmentSchema);