import mongoose from "mongoose";

const studentAttendanceSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student', 
    required: true 
  },
  department: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'CollegeDepartment', 
    required: true 
  },
  course: { 
    type: String, 
    required: true 
  },
  year: { 
    type: String, 
    required: true 
  },
  section: { 
    type: String, 
    required: true 
  },
  subject: { 
    type: String, 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  type: { 
    type: String, 
    enum: ["Lecture", "Lab", "Tutorial", "Exam", "Event", "Practical", "Seminar", "Workshop"], 
    default: "Lecture" 
  },
  status: { 
    type: String, 
    enum: ["Present", "Absent", "Late", "OD", "Leave", "Half-Day", "Sick Leave", "Casual Leave"], 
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
  isLate: { 
    type: Boolean, 
    default: false 
  },
  lateMinutes: { 
    type: Number, 
    default: 0 
  },
  sessionStartTime: { 
    type: String 
  },
  sessionEndTime: { 
    type: String 
  },
  attendancePercentage: { 
    type: Number, 
    min: 0, 
    max: 100 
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
    enum: ["1st Period", "2nd Period", "3rd Period", "4th Period", "5th Period", "6th Period", "7th Period", "8th Period"],
    default: "1st Period"
  },
  roomNumber: {
    type: String
  },
  facultyInCharge: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CollegeFaculty'
  },
  // Leave management
  leaveType: {
    type: String,
    enum: ["Casual Leave", "Sick Leave", "Earned Leave", "Medical Leave", "Other"],
    default: "Other"
  },
  leaveReason: {
    type: String
  },
  leaveApprovedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CollegeFaculty'
  },
  leaveApprovalStatus: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },
  // Integration with other modules
  examId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam'
  },
  lectureScheduleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LectureSchedule'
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
  }
}, {
  timestamps: true
});

// Indexes for efficient queries
studentAttendanceSchema.index({ student: 1, date: 1, subject: 1 });
studentAttendanceSchema.index({ department: 1, date: 1 });
studentAttendanceSchema.index({ course: 1, year: 1, section: 1, date: 1 });
studentAttendanceSchema.index({ facultyInCharge: 1, date: 1 });
studentAttendanceSchema.index({ semester: 1, academicYear: 1 });
studentAttendanceSchema.index({ batchId: 1 });

// Virtual for calculating attendance percentage
studentAttendanceSchema.virtual('isPresent').get(function() {
  return ['Present', 'Late', 'Half-Day'].includes(this.status);
});

// Virtual for calculating attendance status
studentAttendanceSchema.virtual('attendanceStatus').get(function() {
  if (this.status === 'Present') return 'Present';
  if (this.status === 'Late') return 'Late';
  if (this.status === 'Half-Day') return 'Half-Day';
  if (this.status === 'OD') return 'On Duty';
  if (this.status === 'Leave') return 'Leave';
  return 'Absent';
});

// Pre-save middleware to set academic year and semester
studentAttendanceSchema.pre('save', function(next) {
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

export default mongoose.model("StudentAttendance", studentAttendanceSchema);