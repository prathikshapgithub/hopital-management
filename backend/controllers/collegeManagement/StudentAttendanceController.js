import StudentAttendance from "../../models/collegeManagement/StudentAttendance.js";
import Student from "../../models/Student.js";
import CollegeDepartment from "../../models/collegeManagement/CollegeDepartment.js";
import Faculty from "../../models/collegeManagement/Faculty.js";

// Mark individual student attendance
export async function markStudentAttendance(req, res) {
  try {
    const attendance = new StudentAttendance(req.body);
    await attendance.save();
    
    // Update student's attendance statistics
    await updateStudentAttendanceStats(attendance.student);
    
    res.status(201).json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Mark bulk attendance for a class
export async function markBulkStudentAttendance(req, res) {
  try {
    const { 
      department, 
      course, 
      year, 
      section, 
      subject, 
      date, 
      type, 
      attendance: attendanceData, 
      markedBy,
      period,
      roomNumber,
      facultyInCharge,
      batchId
    } = req.body;
    
    // Validate required fields
    if (!department || !course || !year || !section || !subject || !date || !attendanceData || !markedBy) {
      return res.status(400).json({ error: "All required fields must be provided" });
    }

    const attendanceRecords = attendanceData.map(att => ({
      student: att.studentId,
      department,
      course,
      year,
      section,
      subject,
      date: new Date(date),
      type: type || "Lecture",
      status: att.status,
      remarks: att.remarks || "",
      markedBy,
      period: period || "1st Period",
      roomNumber: roomNumber || "",
      facultyInCharge: facultyInCharge || markedBy,
      batchId: batchId || `batch_${Date.now()}`,
      isLate: att.isLate || false,
      lateMinutes: att.lateMinutes || 0,
      sessionStartTime: att.sessionStartTime,
      sessionEndTime: att.sessionEndTime,
      leaveType: att.leaveType,
      leaveReason: att.leaveReason
    }));

    // Check for existing attendance records for the same class and date
    const existingRecords = await StudentAttendance.find({
      department,
      course,
      year,
      section,
      subject,
      date: new Date(date),
      period: period || "1st Period"
    });

    if (existingRecords.length > 0) {
      return res.status(400).json({ error: "Attendance for this class, date, and period already exists" });
    }

    const savedRecords = await StudentAttendance.insertMany(attendanceRecords);
    
    // Update attendance statistics for all students
    const studentIds = attendanceData.map(att => att.studentId);
    for (const studentId of studentIds) {
      await updateStudentAttendanceStats(studentId);
    }

    res.status(201).json({ 
      message: "Bulk attendance marked successfully", 
      count: savedRecords.length,
      records: savedRecords 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all attendance records with enhanced filters
export async function getAllStudentAttendance(req, res) {
  try {
    const { 
      department, 
      course, 
      year, 
      section, 
      subject, 
      student, 
      date, 
      fromDate, 
      toDate, 
      status,
      type,
      period,
      facultyInCharge,
      semester,
      academicYear,
      isVerified,
      page = 1,
      limit = 50,
      sortBy = "date",
      sortOrder = "desc"
    } = req.query;

    const filter = {};
    
    if (department) filter.department = department;
    if (course) filter.course = course;
    if (year) filter.year = year;
    if (section) filter.section = section;
    if (subject) filter.subject = subject;
    if (student) filter.student = student;
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (period) filter.period = period;
    if (facultyInCharge) filter.facultyInCharge = facultyInCharge;
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;
    if (isVerified !== undefined) filter.isVerified = isVerified === 'true';
    
    if (date) {
      filter.date = new Date(date);
    } else if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) filter.date.$lte = new Date(toDate);
    }

    const skip = (page - 1) * limit;
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    const records = await StudentAttendance.find(filter)
      .populate('student', 'name rollNumber email phone')
      .populate('department', 'name code')
      .populate('markedBy', 'name email')
      .populate('facultyInCharge', 'name email')
      .populate('leaveApprovedBy', 'name email')
      .populate('verifiedBy', 'name email')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await StudentAttendance.countDocuments(filter);

    res.json({
      records,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalRecords: total,
        hasNext: skip + records.length < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get comprehensive attendance statistics
export async function getAttendanceStats(req, res) {
  try {
    const { 
      department, 
      course, 
      year, 
      section, 
      fromDate, 
      toDate, 
      semester,
      academicYear,
      subject 
    } = req.query;
    
    const filter = {};
    if (department) filter.department = department;
    if (course) filter.course = course;
    if (year) filter.year = year;
    if (section) filter.section = section;
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;
    if (subject) filter.subject = subject;
    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) filter.date.$lte = new Date(toDate);
    }

    const stats = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            student: "$student",
            department: "$department",
            course: "$course",
            year: "$year",
            section: "$section",
            subject: "$subject"
          },
          totalSessions: { $sum: 1 },
          presentSessions: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
            } 
          },
          absentSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Absent"] }, 1, 0] 
            } 
          },
          lateSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Late"] }, 1, 0] 
            } 
          },
          leaveSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Leave"] }, 1, 0] 
            } 
          },
          odSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "OD"] }, 1, 0] 
            } 
          },
          halfDaySessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Half-Day"] }, 1, 0] 
            } 
          }
        }
      },
      {
        $addFields: {
          attendancePercentage: {
            $multiply: [
              { $divide: ["$presentSessions", "$totalSessions"] },
              100
            ]
          }
        }
      }
    ]);

    // Get defaulters (attendance < 75%)
    const defaulters = stats.filter(stat => stat.attendancePercentage < 75);
    
    // Calculate overall statistics
    const totalStudents = stats.length;
    const totalDefaulters = defaulters.length;
    const avgAttendance = totalStudents > 0 ? 
      stats.reduce((sum, stat) => sum + stat.attendancePercentage, 0) / totalStudents : 0;

    // Subject-wise statistics
    const subjectStats = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$subject",
          totalSessions: { $sum: 1 },
          presentSessions: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
            } 
          },
          avgAttendance: {
            $avg: {
              $cond: [
                { $in: ["$status", ["Present", "Late", "Half-Day"]] },
                100,
                0
              ]
            }
          }
        }
      }
    ]);

    // Department-wise statistics
    const departmentStats = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$department",
          totalSessions: { $sum: 1 },
          presentSessions: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
            } 
          },
          avgAttendance: {
            $avg: {
              $cond: [
                { $in: ["$status", ["Present", "Late", "Half-Day"]] },
                100,
                0
              ]
            }
          }
        }
      }
    ]);

    res.json({
      studentStats: stats,
      defaulters,
      overallStats: {
        totalStudents,
        totalDefaulters,
        avgAttendance: Math.round(avgAttendance * 100) / 100,
        defaulterPercentage: totalStudents > 0 ? (totalDefaulters / totalStudents) * 100 : 0
      },
      subjectStats,
      departmentStats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get students by class with enhanced filtering
export async function getStudentsByClass(req, res) {
  try {
    const { department, course, year, section, subject, date } = req.query;
    
    if (!department || !course || !year || !section) {
      return res.status(400).json({ error: "Department, course, year, and section are required" });
    }

    const filter = {
      department,
      course,
      year,
      section,
      status: "Active"
    };

    const students = await Student.find(filter)
      .populate('department', 'name code')
      .select('name rollNumber email phone attendancePercentage subjectAttendance')
      .sort('rollNumber');

    // If date is provided, check existing attendance
    let existingAttendance = [];
    if (date && subject) {
      existingAttendance = await StudentAttendance.find({
        department,
        course,
        year,
        section,
        subject,
        date: new Date(date)
      }).select('student status remarks');
    }

    const studentsWithAttendance = students.map(student => {
      const existing = existingAttendance.find(att => att.student.toString() === student._id.toString());
      return {
        ...student.toObject(),
        existingAttendance: existing ? {
          status: existing.status,
          remarks: existing.remarks
        } : null
      };
    });

    res.json(studentsWithAttendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get detailed student attendance report
export async function getStudentAttendanceReport(req, res) {
  try {
    const { studentId } = req.params;
    const { fromDate, toDate, subject, semester, academicYear } = req.query;

    const filter = { student: studentId };
    
    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) filter.date.$lte = new Date(toDate);
    }
    if (subject) filter.subject = subject;
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;

    const attendanceRecords = await StudentAttendance.find(filter)
      .populate('department', 'name')
      .populate('markedBy', 'name')
      .sort({ date: -1 });

    // Calculate statistics
    const totalSessions = attendanceRecords.length;
    const presentSessions = attendanceRecords.filter(att => 
      ['Present', 'Late', 'Half-Day'].includes(att.status)
    ).length;
    const absentSessions = attendanceRecords.filter(att => att.status === 'Absent').length;
    const lateSessions = attendanceRecords.filter(att => att.status === 'Late').length;
    const leaveSessions = attendanceRecords.filter(att => att.status === 'Leave').length;
    const odSessions = attendanceRecords.filter(att => att.status === 'OD').length;

    const attendancePercentage = totalSessions > 0 ? (presentSessions / totalSessions) * 100 : 0;

    // Subject-wise breakdown
    const subjectBreakdown = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$subject",
          totalSessions: { $sum: 1 },
          presentSessions: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
            } 
          },
          attendancePercentage: {
            $multiply: [
              { $divide: [
                { $sum: { 
                  $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
                }},
                { $sum: 1 }
              ]},
              100
            ]
          }
        }
      }
    ]);

    // Monthly breakdown
    const monthlyBreakdown = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" }
          },
          totalSessions: { $sum: 1 },
          presentSessions: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
            } 
          },
          attendancePercentage: {
            $multiply: [
              { $divide: [
                { $sum: { 
                  $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
                }},
                { $sum: 1 }
              ]},
              100
            ]
          }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    res.json({
      student: await Student.findById(studentId).populate('department', 'name'),
      attendanceRecords,
      statistics: {
        totalSessions,
        presentSessions,
        absentSessions,
        lateSessions,
        leaveSessions,
        odSessions,
        attendancePercentage: Math.round(attendancePercentage * 100) / 100
      },
      subjectBreakdown,
      monthlyBreakdown
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update student attendance record
export async function updateStudentAttendance(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const attendance = await StudentAttendance.findByIdAndUpdate(
      id,
      { ...updateData, markedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('student', 'name rollNumber')
     .populate('department', 'name')
     .populate('markedBy', 'name');

    if (!attendance) {
      return res.status(404).json({ error: "Attendance record not found" });
    }

    // Update student's attendance statistics
    await updateStudentAttendanceStats(attendance.student);

    res.json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete student attendance record
export async function deleteStudentAttendance(req, res) {
  try {
    const { id } = req.params;
    
    const attendance = await StudentAttendance.findByIdAndDelete(id);
    
    if (!attendance) {
      return res.status(404).json({ error: "Attendance record not found" });
    }

    // Update student's attendance statistics
    await updateStudentAttendanceStats(attendance.student);

    res.json({ message: "Attendance record deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Verify attendance records
export async function verifyAttendance(req, res) {
  try {
    const { id } = req.params;
    const { verifiedBy, remarks } = req.body;

    const attendance = await StudentAttendance.findByIdAndUpdate(
      id,
      { 
        isVerified: true, 
        verifiedBy, 
        verifiedAt: new Date(),
        remarks: remarks || attendance.remarks
      },
      { new: true }
    ).populate('student', 'name rollNumber')
     .populate('verifiedBy', 'name');

    if (!attendance) {
      return res.status(404).json({ error: "Attendance record not found" });
    }

    res.json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get attendance analytics
export async function getAttendanceAnalytics(req, res) {
  try {
    const { department, course, year, section, fromDate, toDate } = req.query;
    
    const filter = {};
    if (department) filter.department = department;
    if (course) filter.course = course;
    if (year) filter.year = year;
    if (section) filter.section = section;
    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) filter.date.$lte = new Date(toDate);
    }

    // Daily attendance trends
    const dailyTrends = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          totalSessions: { $sum: 1 },
          presentSessions: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
            } 
          },
          attendancePercentage: {
            $multiply: [
              { $divide: [
                { $sum: { 
                  $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
                }},
                { $sum: 1 }
              ]},
              100
            ]
          }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // Status distribution
    const statusDistribution = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    // Faculty performance in marking attendance
    const facultyPerformance = await StudentAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$markedBy",
          totalMarked: { $sum: 1 },
          verifiedRecords: { 
            $sum: { $cond: ["$isVerified", 1, 0] }
          }
        }
      }
    ]);

    res.json({
      dailyTrends,
      statusDistribution,
      facultyPerformance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Helper function to update student attendance statistics
async function updateStudentAttendanceStats(studentId) {
  try {
    const student = await Student.findById(studentId);
    if (!student) return;

    const attendanceStats = await StudentAttendance.aggregate([
      { $match: { student: studentId } },
      {
        $group: {
          _id: null,
          totalSessions: { $sum: 1 },
          presentSessions: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day"]] }, 1, 0] 
            } 
          },
          absentSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Absent"] }, 1, 0] 
            } 
          },
          lateSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Late"] }, 1, 0] 
            } 
          },
          leaveSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Leave"] }, 1, 0] 
            } 
          },
          odSessions: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "OD"] }, 1, 0] 
            } 
          }
        }
      }
    ]);

    if (attendanceStats.length > 0) {
      const stats = attendanceStats[0];
      student.totalAttendance = stats.totalSessions;
      student.presentDays = stats.presentSessions;
      student.absentDays = stats.absentSessions;
      student.lateDays = stats.lateSessions;
      student.leaveDays = stats.leaveSessions;
      student.odDays = stats.odSessions;
      student.attendancePercentage = stats.totalSessions > 0 ? 
        (stats.presentSessions / stats.totalSessions) * 100 : 0;
      
      await student.save();
    }
  } catch (error) {
    console.error('Error updating student attendance stats:', error);
  }
}