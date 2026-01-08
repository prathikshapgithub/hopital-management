import { Schema, model } from 'mongoose';

const studentSchema = new Schema({
  name: { 
    type: String, 
    required: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  rollNumber: { 
    type: String, 
    required: true, 
    unique: true 
  },
  registrationNumber: { 
    type: String, 
    unique: true 
  },
  course: { 
    type: Schema.Types.ObjectId, 
    ref: 'Course' 
  },
  department: { 
    type: Schema.Types.ObjectId, 
    ref: 'CollegeDepartment', 
    required: true 
  },
  year: { 
    type: String, 
    required: true,
    enum: ["1st Year", "2nd Year", "3rd Year", "4th Year"]
  },
  section: { 
    type: String, 
    required: true 
  },
  semester: { 
    type: Number, 
    required: true 
  },
  dateOfBirth: { 
    type: Date, 
    required: true 
  },
  gender: { 
    type: String, 
    enum: ["Male", "Female", "Other"], 
    required: true 
  },
  phone: { 
    type: String, 
    required: true 
  },
  address: { 
    type: String, 
    required: true 
  },
  emergencyContact: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    relationship: { type: String, required: true }
  },
  bloodGroup: { 
    type: String 
  },
  admissionDate: { 
    type: Date, 
    default: Date.now 
  },
  status: { 
    type: String, 
    enum: ["Active", "Inactive", "Suspended", "Graduated", "Transferred"], 
    default: "Active" 
  },
  attendance: { 
    type: Number, 
    default: 0 
  },
  totalAttendance: { 
    type: Number, 
    default: 0 
  },
  presentDays: { 
    type: Number, 
    default: 0 
  },
  absentDays: { 
    type: Number, 
    default: 0 
  },
  lateDays: { 
    type: Number, 
    default: 0 
  },
  attendancePercentage: { 
    type: Number, 
    default: 0 
  },
  leaveDays: {
    type: Number,
    default: 0
  },
  odDays: {
    type: Number,
    default: 0
  },
  halfDayCount: {
    type: Number,
    default: 0
  },
  sickLeaveDays: {
    type: Number,
    default: 0
  },
  casualLeaveDays: {
    type: Number,
    default: 0
  },
  subjectAttendance: [{
    subject: { type: String, required: true },
    totalSessions: { type: Number, default: 0 },
    presentSessions: { type: Number, default: 0 },
    absentSessions: { type: Number, default: 0 },
    lateSessions: { type: Number, default: 0 },
    leaveSessions: { type: Number, default: 0 },
    odSessions: { type: Number, default: 0 },
    halfDaySessions: { type: Number, default: 0 },
    attendancePercentage: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: Date.now }
  }],
  monthlyAttendance: [{
    month: { type: String, required: true },
    totalDays: { type: Number, default: 0 },
    presentDays: { type: Number, default: 0 },
    absentDays: { type: Number, default: 0 },
    lateDays: { type: Number, default: 0 },
    leaveDays: { type: Number, default: 0 },
    attendancePercentage: { type: Number, default: 0 }
  }],
  academicYear: {
    type: String,
    required: true
  },
  attendanceWarnings: [{
    date: { type: Date, default: Date.now },
    type: { 
      type: String, 
      enum: ["Low Attendance", "Frequent Absence", "Late Arrival", "Leave Without Notice", "Attendance Below Target"],
      required: true 
    },
    message: { type: String, required: true },
    acknowledged: { type: Boolean, default: false },
    acknowledgedAt: { type: Date },
    severity: { 
      type: String, 
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium"
    }
  }],
  leaveBalance: {
    casualLeave: { type: Number, default: 10 },
    sickLeave: { type: Number, default: 15 },
    earnedLeave: { type: Number, default: 30 },
    maternityLeave: { type: Number, default: 0 },
    paternityLeave: { type: Number, default: 0 }
  },
  leaveHistory: [{
    date: { type: Date, required: true },
    type: { type: String, required: true },
    reason: { type: String },
    approvedBy: { type: Schema.Types.ObjectId, ref: 'CollegeFaculty' },
    status: { 
      type: String, 
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    },
    duration: { type: Number, default: 1 },
    remarks: { type: String }
  }],
  attendanceTarget: {
    type: Number,
    default: 75,
    min: 0,
    max: 100
  },
  attendanceGoal: {
    type: Number,
    default: 85,
    min: 0,
    max: 100
  },
  attendancePattern: {
    averageArrivalTime: { type: String },
    mostFrequentAbsenceDay: { type: String },
    consecutiveAbsenceRecord: { type: Number, default: 0 },
    bestAttendanceMonth: { type: String },
    worstAttendanceMonth: { type: String }
  },
  biometricId: { type: String },
  rfidCardNumber: { type: String },
  lastAttendanceUpdate: {
    type: Date,
    default: Date.now
  },
  guardianInfo: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    occupation: { type: String },
    address: { type: String, required: true },
    relationship: { type: String, required: true }
  },
  academicInfo: {
    previousInstitution: { type: String },
    previousPercentage: { type: Number },
    currentCGPA: { type: Number, default: 0 },
    totalCredits: { type: Number, default: 0 },
    academicStanding: { 
      type: String, 
      enum: ["Good Standing", "Academic Warning", "Academic Probation", "Academic Suspension"],
      default: "Good Standing"
    }
  },
  documents: {
    photo: { type: String },
    idProof: { type: String },
    addressProof: { type: String },
    academicCertificates: [{ type: String }],
    attendanceCard: { type: String }
  },
  hostelInfo: {
    isHosteller: { type: Boolean, default: false },
    hostelId: { type: Schema.Types.ObjectId, ref: 'Hostel' },
    roomNumber: { type: String },
    checkInTime: { type: String },
    checkOutTime: { type: String }
  },
  transportInfo: {
    usesTransport: { type: Boolean, default: false },
    transportRoute: { type: String },
    pickupPoint: { type: String },
    dropPoint: { type: String }
  },
  attendanceSettings: {
    allowLateEntry: { type: Boolean, default: true },
    lateEntryThreshold: { type: Number, default: 15 },
    requireParentNotification: { type: Boolean, default: false },
    autoGenerateWarnings: { type: Boolean, default: true },
    warningThreshold: { type: Number, default: 70 }
  }
}, {
  timestamps: true
});

studentSchema.index({ rollNumber: 1 });
studentSchema.index({ department: 1, year: 1, section: 1 });
studentSchema.index({ email: 1 });
studentSchema.index({ academicYear: 1, semester: 1 });
studentSchema.index({ attendancePercentage: 1 });
studentSchema.index({ status: 1 });
studentSchema.index({ biometricId: 1 });
studentSchema.index({ rfidCardNumber: 1 });

studentSchema.virtual('fullName').get(function() {
  return this.name;
});

studentSchema.virtual('attendanceStatus').get(function() {
  if (this.attendancePercentage >= 90) return 'Excellent';
  if (this.attendancePercentage >= 80) return 'Good';
  if (this.attendancePercentage >= 75) return 'Satisfactory';
  if (this.attendancePercentage >= 60) return 'Poor';
  return 'Critical';
});

studentSchema.virtual('attendanceColor').get(function() {
  if (this.attendancePercentage >= 90) return '#22c55e';
  if (this.attendancePercentage >= 80) return '#10b981';
  if (this.attendancePercentage >= 75) return '#f59e0b';
  if (this.attendancePercentage >= 60) return '#f97316';
  return '#ef4444';
});

studentSchema.virtual('isAttendanceCritical').get(function() {
  return this.attendancePercentage < this.attendanceTarget;
});

studentSchema.virtual('totalLeaveBalance').get(function() {
  return this.leaveBalance.casualLeave + this.leaveBalance.sickLeave + this.leaveBalance.earnedLeave;
});

studentSchema.methods.updateAttendanceStats = function() {
  this.attendancePercentage = this.totalAttendance > 0 ? 
    (this.presentDays / this.totalAttendance) * 100 : 0;
  this.lastAttendanceUpdate = new Date();
  return this.save();
};

studentSchema.methods.addAttendanceWarning = function(type, message, severity = "Medium") {
  this.attendanceWarnings.push({
    type,
    message,
    severity,
    date: new Date()
  });
  return this.save();
};

studentSchema.methods.acknowledgeWarning = function(warningId) {
  const warning = this.attendanceWarnings.id(warningId);
  if (warning) {
    warning.acknowledged = true;
    warning.acknowledgedAt = new Date();
    return this.save();
  }
  return Promise.reject(new Error('Warning not found'));
};

studentSchema.methods.updateSubjectAttendance = function(subject, isPresent, isLate = false) {
  let subjectAttendance = this.subjectAttendance.find(sa => sa.subject === subject);
  
  if (!subjectAttendance) {
    subjectAttendance = {
      subject,
      totalSessions: 0,
      presentSessions: 0,
      absentSessions: 0,
      lateSessions: 0,
      leaveSessions: 0,
      odSessions: 0,
      halfDaySessions: 0,
      attendancePercentage: 0
    };
    this.subjectAttendance.push(subjectAttendance);
  }
  
  subjectAttendance.totalSessions += 1;
  
  if (isPresent) {
    subjectAttendance.presentSessions += 1;
    if (isLate) {
      subjectAttendance.lateSessions += 1;
    }
  } else {
    subjectAttendance.absentSessions += 1;
  }
  
  subjectAttendance.attendancePercentage = 
    (subjectAttendance.presentSessions / subjectAttendance.totalSessions) * 100;
  
  return this.save();
};

studentSchema.pre('save', function(next) {
  if (!this.academicYear) {
    const currentYear = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    if (month >= 6) {
      this.academicYear = `${currentYear}-${currentYear + 1}`;
    } else {
      this.academicYear = `${currentYear - 1}-${currentYear}`;
    }
  }
  next();
});

const Student = model('Student', studentSchema);

export default Student;
