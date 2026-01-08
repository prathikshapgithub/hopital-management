import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  // Student Information
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Enrollment", 
    required: true 
  },
  studentName: { type: String, required: true },
  studentId: { type: String, required: true },
  
  // Academic Information
  department: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "CollegeDepartment", 
    required: true 
  },
  course: { type: String, required: true },
  academicYear: { type: String, required: true },
  semester: { type: String, required: true },
  
  // Exam Information
  exam: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Exam", 
    required: true 
  },
  examName: { type: String, required: true },
  examType: { type: String, required: true },
  subject: { type: String, required: true },
  
  // Result Details
  totalMarks: { type: Number, required: true },
  obtainedMarks: { type: Number, required: true },
  passingMarks: { type: Number, required: true },
  percentage: { type: Number },
  
  // Grading System
  grade: { 
    type: String, 
    enum: ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F']
  },
  gradePoints: { type: Number },
  
  // Status
  resultStatus: { 
    type: String, 
    enum: ['Pass', 'Fail', 'Supplementary', 'Reappear']
  },
  
  // Faculty Information
  evaluatedBy: {
    name: { type: String, required: true },
    facultyId: { type: String },
    email: { type: String }
  },
  
  // Additional Information
  remarks: { type: String },
  isRevaluation: { type: Boolean, default: false },
  revaluationMarks: { type: Number },
  revaluationGrade: { type: String },
  
  // Result Analysis
  classRank: { type: Number },
  totalStudents: { type: Number },
  averageScore: { type: Number },
  
  // Timestamps
  examDate: { type: Date, required: true },
  resultDate: { type: Date, default: Date.now },
  publishedDate: { type: Date },
  
  // Status
  isPublished: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: false }
}, {
  timestamps: true
});

// Calculate percentage, grade, and status before saving
resultSchema.pre('save', function(next) {
  // Calculate percentage
  this.percentage = (this.obtainedMarks / this.totalMarks) * 100;
  
  // Calculate grade and grade points
  if (this.percentage >= 90) {
    this.grade = 'A+';
    this.gradePoints = 10;
  } else if (this.percentage >= 80) {
    this.grade = 'A';
    this.gradePoints = 9;
  } else if (this.percentage >= 70) {
    this.grade = 'B+';
    this.gradePoints = 8;
  } else if (this.percentage >= 60) {
    this.grade = 'B';
    this.gradePoints = 7;
  } else if (this.percentage >= 50) {
    this.grade = 'C+';
    this.gradePoints = 6;
  } else if (this.percentage >= 40) {
    this.grade = 'C';
    this.gradePoints = 5;
  } else if (this.percentage >= 35) {
    this.grade = 'D';
    this.gradePoints = 4;
  } else {
    this.grade = 'F';
    this.gradePoints = 0;
  }
  
  // Determine result status
  if (this.obtainedMarks >= this.passingMarks) {
    this.resultStatus = 'Pass';
  } else if (this.percentage >= 35) {
    this.resultStatus = 'Supplementary';
  } else {
    this.resultStatus = 'Fail';
  }
  
  next();
});

// Virtual for result summary
resultSchema.virtual('resultSummary').get(function() {
  return {
    student: this.studentName,
    exam: this.examName,
    subject: this.subject,
    marks: `${this.obtainedMarks}/${this.totalMarks}`,
    percentage: `${this.percentage.toFixed(2)}%`,
    grade: this.grade,
    status: this.resultStatus
  };
});

// Index for better query performance
resultSchema.index({ student: 1, exam: 1 });
resultSchema.index({ department: 1, semester: 1 });
resultSchema.index({ examDate: 1 });
resultSchema.index({ isPublished: 1 });

export default mongoose.model("Result", resultSchema);