import FacultyAttendance from "../../models/collegeManagement/FacultyAttendance.js";
import Faculty from "../../models/collegeManagement/Faculty.js";
import CollegeDepartment from "../../models/collegeManagement/CollegeDepartment.js";

// Mark individual faculty attendance
export async function markFacultyAttendance(req, res) {
  try {
    const attendance = new FacultyAttendance(req.body);
    await attendance.save();
    
    // Update faculty's attendance statistics
    await updateFacultyAttendanceStats(attendance.faculty);
    
    res.status(201).json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Mark bulk attendance for faculty in a department
export async function markBulkFacultyAttendance(req, res) {
  try {
    const { 
      department, 
      date, 
      type, 
      attendance: attendanceData, 
      markedBy,
      period,
      roomNumber,
      batchId
    } = req.body;
    
    // Validate required fields
    if (!department || !date || !attendanceData || !markedBy) {
      return res.status(400).json({ error: "All required fields must be provided" });
    }

    const attendanceRecords = attendanceData.map(att => ({
      faculty: att.facultyId,
      department,
      date: new Date(date),
      type: type || "Teaching Day",
      status: att.status,
      remarks: att.remarks || "",
      markedBy,
      period: period || "Full Day",
      roomNumber: roomNumber || "",
      batchId: batchId || `batch_${Date.now()}`,
      checkInTime: att.checkInTime,
      checkOutTime: att.checkOutTime,
      isLate: att.isLate || false,
      lateMinutes: att.lateMinutes || 0,
      workingHours: att.workingHours || 0,
      overtimeHours: att.overtimeHours || 0,
      leaveType: att.leaveType,
      leaveReason: att.leaveReason,
      workDescription: att.workDescription,
      tasksCompleted: att.tasksCompleted || []
    }));

    // Check for existing attendance records for the same department and date
    const existingRecords = await FacultyAttendance.find({
      department,
      date: new Date(date),
      period: period || "Full Day"
    });

    if (existingRecords.length > 0) {
      return res.status(400).json({ error: "Attendance for this department, date, and period already exists" });
    }

    const savedRecords = await FacultyAttendance.insertMany(attendanceRecords);
    
    // Update attendance statistics for all faculty
    const facultyIds = attendanceData.map(att => att.facultyId);
    for (const facultyId of facultyIds) {
      await updateFacultyAttendanceStats(facultyId);
    }

    res.status(201).json({ 
      message: "Bulk faculty attendance marked successfully", 
      count: savedRecords.length,
      records: savedRecords 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all faculty attendance records with enhanced filters
export async function getAllFacultyAttendance(req, res) {
  try {
    const { 
      department, 
      faculty, 
      date, 
      fromDate, 
      toDate, 
      status,
      type,
      period,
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
    if (faculty) filter.faculty = faculty;
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (period) filter.period = period;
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
    
    const records = await FacultyAttendance.find(filter)
      .populate('faculty', 'name email phone designation')
      .populate('department', 'name code')
      .populate('markedBy', 'name email')
      .populate('approvedBy', 'name email')
      .populate('verifiedBy', 'name email')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await FacultyAttendance.countDocuments(filter);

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

// Get comprehensive faculty attendance statistics
export async function getFacultyAttendanceStats(req, res) {
  try {
    const { 
      department, 
      fromDate, 
      toDate, 
      semester,
      academicYear,
      type 
    } = req.query;
    
    const filter = {};
    if (department) filter.department = department;
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;
    if (type) filter.type = type;
    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) filter.date.$lte = new Date(toDate);
    }

    const stats = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            faculty: "$faculty",
            department: "$department"
          },
          totalDays: { $sum: 1 },
          presentDays: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
            } 
          },
          absentDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Absent"] }, 1, 0] 
            } 
          },
          lateDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Late"] }, 1, 0] 
            } 
          },
          leaveDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Leave"] }, 1, 0] 
            } 
          },
          workFromHomeDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Work From Home"] }, 1, 0] 
            } 
          },
          totalWorkingHours: { $sum: "$workingHours" },
          totalOvertimeHours: { $sum: "$overtimeHours" },
          totalLateMinutes: { $sum: "$lateMinutes" }
        }
      },
      {
        $addFields: {
          attendancePercentage: {
            $multiply: [
              { $divide: ["$presentDays", "$totalDays"] },
              100
            ]
          },
          avgWorkingHours: {
            $cond: [
              { $gt: ["$totalDays", 0] },
              { $divide: ["$totalWorkingHours", "$totalDays"] },
              0
            ]
          }
        }
      }
    ]);

    // Get defaulters (attendance < 80%)
    const defaulters = stats.filter(stat => stat.attendancePercentage < 80);
    
    // Calculate overall statistics
    const totalFaculty = stats.length;
    const totalDefaulters = defaulters.length;
    const avgAttendance = totalFaculty > 0 ? 
      stats.reduce((sum, stat) => sum + stat.attendancePercentage, 0) / totalFaculty : 0;

    // Department-wise statistics
    const departmentStats = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$department",
          totalDays: { $sum: 1 },
          presentDays: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
            } 
          },
          avgAttendance: {
            $avg: {
              $cond: [
                { $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] },
                100,
                0
              ]
            }
          },
          totalWorkingHours: { $sum: "$workingHours" }
        }
      }
    ]);

    // Type-wise statistics
    const typeStats = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$type",
          totalDays: { $sum: 1 },
          presentDays: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
            } 
          },
          avgAttendance: {
            $avg: {
              $cond: [
                { $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] },
                100,
                0
              ]
            }
          }
        }
      }
    ]);

    res.json({
      facultyStats: stats,
      defaulters,
      overallStats: {
        totalFaculty,
        totalDefaulters,
        avgAttendance: Math.round(avgAttendance * 100) / 100,
        defaulterPercentage: totalFaculty > 0 ? (totalDefaulters / totalFaculty) * 100 : 0
      },
      departmentStats,
      typeStats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get faculty by department with enhanced filtering
export async function getFacultyByDepartment(req, res) {
  try {
    const { departmentId } = req.params;
    const { date, type } = req.query;
    
    if (!departmentId) {
      return res.status(400).json({ error: "Department ID is required" });
    }

    const filter = {
      department: departmentId,
      status: "Active"
    };

    const faculty = await Faculty.find(filter)
      .populate('department', 'name code')
      .select('name email phone designation attendancePercentage')
      .sort('name');

    // If date is provided, check existing attendance
    let existingAttendance = [];
    if (date) {
      existingAttendance = await FacultyAttendance.find({
        department: departmentId,
        date: new Date(date),
        period: type === "Half-Day" ? "Half Day" : "Full Day"
      }).select('faculty status remarks checkInTime checkOutTime');
    }

    const facultyWithAttendance = faculty.map(fac => {
      const existing = existingAttendance.find(att => att.faculty.toString() === fac._id.toString());
      return {
        ...fac.toObject(),
        existingAttendance: existing ? {
          status: existing.status,
          remarks: existing.remarks,
          checkInTime: existing.checkInTime,
          checkOutTime: existing.checkOutTime
        } : null
      };
    });

    res.json(facultyWithAttendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get detailed faculty attendance report
export async function getFacultyAttendanceReport(req, res) {
  try {
    const { facultyId } = req.params;
    const { fromDate, toDate, type, semester, academicYear } = req.query;

    const filter = { faculty: facultyId };
    
    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) filter.date.$lte = new Date(toDate);
    }
    if (type) filter.type = type;
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;

    const attendanceRecords = await FacultyAttendance.find(filter)
      .populate('department', 'name')
      .populate('markedBy', 'name')
      .populate('approvedBy', 'name')
      .sort({ date: -1 });

    // Calculate statistics
    const totalDays = attendanceRecords.length;
    const presentDays = attendanceRecords.filter(att => 
      ['Present', 'Late', 'Half-Day', 'Work From Home'].includes(att.status)
    ).length;
    const absentDays = attendanceRecords.filter(att => att.status === 'Absent').length;
    const lateDays = attendanceRecords.filter(att => att.status === 'Late').length;
    const leaveDays = attendanceRecords.filter(att => att.status === 'Leave').length;
    const workFromHomeDays = attendanceRecords.filter(att => att.status === 'Work From Home').length;

    const attendancePercentage = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;

    // Type-wise breakdown
    const typeBreakdown = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$type",
          totalDays: { $sum: 1 },
          presentDays: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
            } 
          },
          attendancePercentage: {
            $multiply: [
              { $divide: [
                { $sum: { 
                  $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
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
    const monthlyBreakdown = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" }
          },
          totalDays: { $sum: 1 },
          presentDays: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
            } 
          },
          totalWorkingHours: { $sum: "$workingHours" },
          totalOvertimeHours: { $sum: "$overtimeHours" },
          attendancePercentage: {
            $multiply: [
              { $divide: [
                { $sum: { 
                  $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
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

    // Working hours analysis
    const workingHoursStats = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalWorkingHours: { $sum: "$workingHours" },
          totalOvertimeHours: { $sum: "$overtimeHours" },
          avgWorkingHours: { $avg: "$workingHours" },
          avgOvertimeHours: { $avg: "$overtimeHours" },
          totalLateMinutes: { $sum: "$lateMinutes" }
        }
      }
    ]);

    res.json({
      faculty: await Faculty.findById(facultyId).populate('department', 'name'),
      attendanceRecords,
      statistics: {
        totalDays,
        presentDays,
        absentDays,
        lateDays,
        leaveDays,
        workFromHomeDays,
        attendancePercentage: Math.round(attendancePercentage * 100) / 100,
        workingHours: workingHoursStats[0] || { totalWorkingHours: 0, totalOvertimeHours: 0, avgWorkingHours: 0, avgOvertimeHours: 0, totalLateMinutes: 0 }
      },
      typeBreakdown,
      monthlyBreakdown
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update faculty attendance record
export async function updateFacultyAttendance(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const attendance = await FacultyAttendance.findByIdAndUpdate(
      id,
      { ...updateData, markedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('faculty', 'name email')
     .populate('department', 'name')
     .populate('markedBy', 'name');

    if (!attendance) {
      return res.status(404).json({ error: "Attendance record not found" });
    }

    // Update faculty's attendance statistics
    await updateFacultyAttendanceStats(attendance.faculty);

    res.json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Update leave approval status
export async function updateLeaveApproval(req, res) {
  try {
    const { id } = req.params;
    const { approvedBy, approvalStatus, remarks } = req.body;

    const attendance = await FacultyAttendance.findByIdAndUpdate(
      id,
      { 
        approvedBy, 
        approvalStatus, 
        remarks: remarks || attendance.remarks,
        markedAt: new Date()
      },
      { new: true, runValidators: true }
    ).populate('faculty', 'name email')
     .populate('approvedBy', 'name');

    if (!attendance) {
      return res.status(404).json({ error: "Attendance record not found" });
    }

    res.json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete faculty attendance record
export async function deleteFacultyAttendance(req, res) {
  try {
    const { id } = req.params;
    
    const attendance = await FacultyAttendance.findByIdAndDelete(id);
    
    if (!attendance) {
      return res.status(404).json({ error: "Attendance record not found" });
    }

    // Update faculty's attendance statistics
    await updateFacultyAttendanceStats(attendance.faculty);

    res.json({ message: "Attendance record deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Verify faculty attendance records
export async function verifyFacultyAttendance(req, res) {
  try {
    const { id } = req.params;
    const { verifiedBy, remarks } = req.body;

    const attendance = await FacultyAttendance.findByIdAndUpdate(
      id,
      { 
        isVerified: true, 
        verifiedBy, 
        verifiedAt: new Date(),
        remarks: remarks || attendance.remarks
      },
      { new: true }
    ).populate('faculty', 'name email')
     .populate('verifiedBy', 'name');

    if (!attendance) {
      return res.status(404).json({ error: "Attendance record not found" });
    }

    res.json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get faculty attendance analytics
export async function getFacultyAttendanceAnalytics(req, res) {
  try {
    const { department, fromDate, toDate, type } = req.query;
    
    const filter = {};
    if (department) filter.department = department;
    if (type) filter.type = type;
    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) filter.date.$lte = new Date(toDate);
    }

    // Daily attendance trends
    const dailyTrends = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          totalDays: { $sum: 1 },
          presentDays: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
            } 
          },
          attendancePercentage: {
            $multiply: [
              { $divide: [
                { $sum: { 
                  $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
                }},
                { $sum: 1 }
              ]},
              100
            ]
          },
          totalWorkingHours: { $sum: "$workingHours" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // Status distribution
    const statusDistribution = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    // Working hours analysis
    const workingHoursAnalysis = await FacultyAttendance.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$faculty",
          totalWorkingHours: { $sum: "$workingHours" },
          totalOvertimeHours: { $sum: "$overtimeHours" },
          avgWorkingHours: { $avg: "$workingHours" },
          totalLateMinutes: { $sum: "$lateMinutes" }
        }
      }
    ]);

    res.json({
      dailyTrends,
      statusDistribution,
      workingHoursAnalysis
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Helper function to update faculty attendance statistics
async function updateFacultyAttendanceStats(facultyId) {
  try {
    const faculty = await Faculty.findById(facultyId);
    if (!faculty) return;

    const attendanceStats = await FacultyAttendance.aggregate([
      { $match: { faculty: facultyId } },
      {
        $group: {
          _id: null,
          totalDays: { $sum: 1 },
          presentDays: { 
            $sum: { 
              $cond: [{ $in: ["$status", ["Present", "Late", "Half-Day", "Work From Home"]] }, 1, 0] 
            } 
          },
          absentDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Absent"] }, 1, 0] 
            } 
          },
          lateDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Late"] }, 1, 0] 
            } 
          },
          leaveDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Leave"] }, 1, 0] 
            } 
          },
          workFromHomeDays: { 
            $sum: { 
              $cond: [{ $eq: ["$status", "Work From Home"] }, 1, 0] 
            } 
          },
          totalWorkingHours: { $sum: "$workingHours" },
          totalOvertimeHours: { $sum: "$overtimeHours" }
        }
      }
    ]);

    if (attendanceStats.length > 0) {
      const stats = attendanceStats[0];
      faculty.totalAttendance = stats.totalDays;
      faculty.presentDays = stats.presentDays;
      faculty.absentDays = stats.absentDays;
      faculty.lateDays = stats.lateDays;
      faculty.leaveDays = stats.leaveDays;
      faculty.workFromHomeDays = stats.workFromHomeDays;
      faculty.totalWorkingHours = stats.totalWorkingHours;
      faculty.totalOvertimeHours = stats.totalOvertimeHours;
      faculty.attendancePercentage = stats.totalDays > 0 ? 
        (stats.presentDays / stats.totalDays) * 100 : 0;
      
      await faculty.save();
    }
  } catch (error) {
    console.error('Error updating faculty attendance stats:', error);
  }
}