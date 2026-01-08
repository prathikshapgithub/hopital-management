import mongoose from "mongoose";

const examSchema = new mongoose.Schema({
  // Basic Information
  examName: { 
    type: String, 
    required: true 
  },
  examCode: { 
    type: String, 
    required: true, 
    unique: true 
  },
  
  // Academic Information
  department: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "CollegeDepartment", 
    required: true 
  },
  course: { 
    type: String, 
    required: true 
  },
  academicYear: { 
    type: String, 
    required: true 
  },
  semester: { 
    type: String, 
    required: true,
    enum: ['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester']
  },
  
  // Exam Details
  examType: { 
    type: String, 
    required: true,
    enum: ['Mid Semester', 'End Semester', 'Unit Test', 'Project', 'Assignment', 'Practical', 'Viva', 'Other']
  },
  subject: { 
    type: String, 
    required: true 
  },
  totalMarks: { 
    type: Number, 
    required: true,
    min: 1 
  },
  passingMarks: { 
    type: Number, 
    required: true,
    min: 1 
  },
  
  // Schedule Information
  examDate: { 
    type: Date, 
    required: true 
  },
  startTime: { 
    type: String, 
    required: true 
  },
  endTime: { 
    type: String, 
    required: true 
  },
  duration: { 
    type: Number, 
    required: true,
    min: 1,
    comment: "Duration in minutes"
  },
  
  // Venue Information
  venue: {
    roomNumber: { type: String, required: true },
    building: { type: String, required: true },
    floor: { type: String },
    capacity: { type: Number, min: 1 }
  },
  
  // Exam Instructions
  instructions: { 
    type: String 
  },
  allowedMaterials: [{ 
    type: String 
  }],
  prohibitedItems: [{ 
    type: String 
  }],
  
  // Status and Management
  status: { 
    type: String, 
    enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled', 'Postponed'], 
    default: 'Scheduled' 
  },
  examMode: { 
    type: String, 
    enum: ['Offline', 'Online', 'Hybrid'], 
    default: 'Offline' 
  },
  
  // Faculty Information
  examCoordinator: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String }
  },
  invigilators: [{
    name: { type: String },
    email: { type: String },
    phone: { type: String }
  }],
  
  // Student Information
  eligibleStudents: { 
    type: Number, 
    default: 0 
  },
  registeredStudents: { 
    type: Number, 
    default: 0 
  },
  
  // Additional Information
  notes: { 
    type: String 
  },
  attachments: [{
    fileName: { type: String },
    fileUrl: { type: String },
    uploadedAt: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

// Virtual for exam status based on date
examSchema.virtual('examStatus').get(function() {
  const now = new Date();
  const examDate = new Date(this.examDate);
  
  if (this.status === 'Cancelled' || this.status === 'Postponed') {
    return this.status;
  }
  
  if (now < examDate) {
    return 'Upcoming';
  } else if (now >= examDate && now <= new Date(examDate.getTime() + this.duration * 60000)) {
    return 'In Progress';
  } else {
    return 'Completed';
  }
});

// Index for better query performance
examSchema.index({ examDate: 1, department: 1, status: 1 });

export default mongoose.model("Exam", examSchema);