import mongoose from "mongoose";

const hostelResidentSchema = new mongoose.Schema({
  hostel: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Hostel", 
    required: true 
  },
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Student", 
    required: true 
  },
  roomNumber: { 
    type: String, 
    required: true 
  },
  checkInDate: { 
    type: Date, 
    required: true 
  },
  checkOutDate: { 
    type: Date 
  },
  status: { 
    type: String, 
    enum: ["Active", "Inactive", "Temporary Leave", "Graduated"], 
    default: "Active" 
  },
  emergencyContact: {
    name: { type: String },
    phone: { type: String },
    relationship: { type: String }
  },
  specialRequirements: { 
    type: String 
  },
  notes: { 
    type: String 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Update the updatedAt field before saving
hostelResidentSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

export default mongoose.model("HostelResident", hostelResidentSchema); 