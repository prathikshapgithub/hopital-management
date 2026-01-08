import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true 
  },
  code: { 
    type: String, 
    required: true, 
    unique: true,
    uppercase: true
  },
  description: { 
    type: String 
  },
  established: { 
    type: Date, 
    default: Date.now 
  },
  headOfDepartment: {
    name: { type: String },
    email: { type: String },
    phone: { type: String }
  },
  contactInfo: {
    email: { type: String },
    phone: { type: String },
    location: { type: String }
  },
  status: { 
    type: String, 
    enum: ['Active', 'Inactive'], 
    default: 'Active' 
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for student count
departmentSchema.virtual('studentCount', {
  ref: 'Enrollment',
  localField: '_id',
  foreignField: 'department',
  count: true
});

// Virtual for faculty count
departmentSchema.virtual('facultyCount', {
  ref: 'CollegeFaculty',
  localField: '_id',
  foreignField: 'department',
  count: true
});

export default mongoose.model("CollegeDepartment", departmentSchema);