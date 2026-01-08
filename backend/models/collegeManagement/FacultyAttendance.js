import mongoose from "mongoose";

const facultyAttendanceSchema = new mongoose.Schema({
  faculty: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'CollegeFaculty', 
    required: true 
  },
  department: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'CollegeDepartment', 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  type: { 
    type: String, 
    enum: ["Teaching Day", "Non-Teaching Day", "Event", "OD", "Meeting", "Training", "Conference", "Workshop", "Seminar"], 
    default: "Teaching Day" 
  },
  status: { 
    type: String, 
    enum: ["Present", "Absent", "Late", "OD", "Leave", "Half-Day", "Work From Home", "Sick Leave", "Casual Leave"], 
    required: true 
  },
  remarks: { 
    type: String, 
    default: "" 
  },
  markedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'CollegeFaculty', 
    required: true 
  },
  markedAt: { 
    type: Date, 
    default: Date.now 
  },
  checkInTime: { 
    type: String 
  },
  checkOutTime: { 
    type: String 
  },
  isLate: { 
    type: Boolean, 
    default: false 
  },
  lateMinutes: { 
    type: Number, 
    default: 0 
  },
  workingHours: { 
    type: Number, 
    default: 0 
  },
  overtimeHours: { 
    type: Number, 
    default: 0 
  },
  leaveType: { 
    type: String, 
    enum: ["Casual Leave", "Sick Leave", "Earned Leave", "Maternity Leave", "Paternity Leave", "Medical Leave", "Other"], 
    default: "Other" 
  },
  leaveReason: { 
    type: String 
  },
  approvedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'CollegeFaculty' 
  },
  approvalStatus: { 
    type: String, 
    enum: ["Pending", "Approved", "Rejected"], 
    default: "Pending" 
  },
  // Enhanced fields for better tracking
  semester: {
    type: String,
    required: true
  },
  academicYear: {
    type: String,
    required: true
  },
  period: {
    type: String,
    enum: ["Morning", "Afternoon", "Full Day", "Evening"],
    default: "Full Day"
  },
  roomNumber: {
    type: String
  },
  // Teaching schedule integration
  scheduledClasses: [{
    subject: String,
    course: String,
    year: String,
    section: String,
    startTime: String,
    endTime: String,
    roomNumber: String
  }],
  // Work details
  workDescription: {
    type: String
  },
  tasksCompleted: [{
    task: String,
    status: {
      type: String,
      enum: ["Completed", "In Progress", "Pending"],
      default: "Pending"
    },
    remarks: String
  }],
  // Integration with other modules
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  },
  meetingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Meeting'
  },
  // Metadata
  isVerified: {
    type: Boolean,
    default: false
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CollegeFaculty'
  },
  verifiedAt: {
    type: Date
  },
  // For bulk operations
  batchId: {
    type: String
  },
  // Performance tracking
  performanceRating: {
    type: Number,
    min: 1,
    max: 5
  },
  performanceRemarks: {
    type: String
  }
}, {
  timestamps: true
});

// Indexes for efficient queries
facultyAttendanceSchema.index({ faculty: 1, date: 1 });
facultyAttendanceSchema.index({ department: 1, date: 1 });
facultyAttendanceSchema.index({ status: 1, date: 1 });
facultyAttendanceSchema.index({ faculty: 1, semester: 1, academicYear: 1 });
facultyAttendanceSchema.index({ batchId: 1 });

// Virtual for calculating attendance status
facultyAttendanceSchema.virtual('isPresent').get(function() {
  return ['Present', 'Late', 'Half-Day', 'Work From Home'].includes(this.status);
});

// Virtual for calculating attendance status
facultyAttendanceSchema.virtual('attendanceStatus').get(function() {
  if (this.status === 'Present') return 'Present';
  if (this.status === 'Late') return 'Late';
  if (this.status === 'Half-Day') return 'Half-Day';
  if (this.status === 'Work From Home') return 'Work From Home';
  if (this.status === 'OD') return 'On Duty';
  if (this.status === 'Leave') return 'Leave';
  return 'Absent';
});

// Virtual for calculating total working hours
facultyAttendanceSchema.virtual('totalHours').get(function() {
  return this.workingHours + this.overtimeHours;
});

// Pre-save middleware to set academic year and semester
facultyAttendanceSchema.pre('save', function(next) {
  if (!this.academicYear) {
    const currentYear = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    if (month >= 6) {
      this.academicYear = `${currentYear}-${currentYear + 1}`;
    } else {
      this.academicYear = `${currentYear - 1}-${currentYear}`;
    }
  }
  
  if (!this.semester) {
    const month = new Date().getMonth() + 1;
    if (month >= 6 && month <= 11) {
      this.semester = "Odd Semester";
    } else {
      this.semester = "Even Semester";
    }
  }
  next();
});

export default mongoose.model("FacultyAttendance", facultyAttendanceSchema);