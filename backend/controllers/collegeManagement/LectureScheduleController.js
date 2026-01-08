import LectureSchedule from "../../models/collegeManagement/LectureSchedule.js";
import RoomAllocation from "../../models/collegeManagement/RoomAllocation.js";
import CollegeFaculty from "../../models/collegeManagement/Faculty.js";
import CollegeDepartment from "../../models/collegeManagement/CollegeDepartment.js";
import FacultySubjectMapping from "../../models/collegeManagement/FacultySubjectMapping.js";

// Create a new lecture schedule
export async function createLectureSchedule(req, res) {
  try {
    // Check for conflicts before creating
    const conflicts = await checkScheduleConflicts(req.body);
    if (conflicts.length > 0) {
      return res.status(400).json({ 
        error: "Schedule conflicts detected", 
        conflicts 
      });
    }

    const schedule = new LectureSchedule(req.body);
    await schedule.save();
    
    // Populate references for response
    await schedule.populate([
      { path: 'department', select: 'name code' },
      { path: 'faculty', select: 'name email designation' },
      { path: 'coFaculty', select: 'name email designation' },
      { path: 'room', select: 'roomNumber roomName building capacity' },
      { path: 'alternateRoom', select: 'roomNumber roomName building capacity' }
    ]);
    
    res.status(201).json(schedule);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all lecture schedules with populated data
export async function getAllLectureSchedules(req, res) {
  try {
    const { 
      department, 
      faculty, 
      room, 
      day, 
      academicSession, 
      term,
      course,
      academicYear,
      semester,
      section,
      status,
      isActive
    } = req.query;

    // Build query
    let query = {};
    if (department) query.department = department;
    if (faculty) query.faculty = faculty;
    if (room) query.room = room;
    if (day) query.day = day;
    if (academicSession) query.academicSession = academicSession;
    if (term) query.term = term;
    if (course) query.course = course;
    if (academicYear) query.academicYear = academicYear;
    if (semester) query.semester = semester;
    if (section) query.section = section;
    if (status) query.status = status;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const schedules = await LectureSchedule.find(query)
      .populate('department', 'name code')
      .populate('faculty', 'name email designation')
      .populate('coFaculty', 'name email designation')
      .populate('room', 'roomNumber roomName building capacity type')
      .populate('alternateRoom', 'roomNumber roomName building capacity type')
      .sort({ day: 1, startTime: 1 });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get lecture schedule by ID
export async function getLectureScheduleById(req, res) {
  try {
    const { id } = req.params;
    const schedule = await LectureSchedule.findById(id)
      .populate('department', 'name code')
      .populate('faculty', 'name email designation')
      .populate('coFaculty', 'name email designation')
      .populate('room', 'roomNumber roomName building capacity type')
      .populate('alternateRoom', 'roomNumber roomName building capacity type');
    
    if (!schedule) {
      return res.status(404).json({ error: "Lecture schedule not found" });
    }
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update lecture schedule
export async function updateLectureSchedule(req, res) {
  try {
    const { id } = req.params;
    
    // Check for conflicts before updating
    const conflicts = await checkScheduleConflicts(req.body, id);
    if (conflicts.length > 0) {
      return res.status(400).json({ 
        error: "Schedule conflicts detected", 
        conflicts 
      });
    }

    const schedule = await LectureSchedule.findByIdAndUpdate(id, req.body, { new: true })
      .populate('department', 'name code')
      .populate('faculty', 'name email designation')
      .populate('coFaculty', 'name email designation')
      .populate('room', 'roomNumber roomName building capacity type')
      .populate('alternateRoom', 'roomNumber roomName building capacity type');
    
    if (!schedule) {
      return res.status(404).json({ error: "Lecture schedule not found" });
    }
    res.json(schedule);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete a lecture schedule
export async function deleteLectureSchedule(req, res) {
  try {
    const { id } = req.params;
    const schedule = await LectureSchedule.findByIdAndDelete(id);
    
    if (!schedule) {
      return res.status(404).json({ error: "Lecture schedule not found" });
    }
    res.json({ message: "Lecture schedule deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Check for schedule conflicts
async function checkScheduleConflicts(scheduleData, excludeId = null) {
  const conflicts = [];
  
  // Check faculty conflicts
  const facultyConflicts = await LectureSchedule.find({
    faculty: scheduleData.faculty,
    day: scheduleData.day,
    isActive: true,
    _id: { $ne: excludeId }
  }).populate('room', 'roomNumber roomName');

  for (const conflict of facultyConflicts) {
    if (hasTimeOverlap(scheduleData.startTime, scheduleData.endTime, conflict.startTime, conflict.endTime)) {
      conflicts.push({
        type: 'Faculty Conflict',
        message: `Faculty is already scheduled for ${conflict.subject} in ${conflict.room.roomName} at ${conflict.startTime}-${conflict.endTime}`,
        conflictingSchedule: conflict
      });
    }
  }

  // Check room conflicts
  const roomConflicts = await LectureSchedule.find({
    room: scheduleData.room,
    day: scheduleData.day,
    isActive: true,
    _id: { $ne: excludeId }
  }).populate('faculty', 'name');

  for (const conflict of roomConflicts) {
    if (hasTimeOverlap(scheduleData.startTime, scheduleData.endTime, conflict.startTime, conflict.endTime)) {
      conflicts.push({
        type: 'Room Conflict',
        message: `Room is already occupied by ${conflict.subject} taught by ${conflict.faculty.name} at ${conflict.startTime}-${conflict.endTime}`,
        conflictingSchedule: conflict
      });
    }
  }

  // Check student group conflicts (same class at same time)
  const studentGroupConflicts = await LectureSchedule.find({
    department: scheduleData.department,
    course: scheduleData.course,
    academicYear: scheduleData.academicYear,
    semester: scheduleData.semester,
    section: scheduleData.section,
    day: scheduleData.day,
    isActive: true,
    _id: { $ne: excludeId }
  });

  for (const conflict of studentGroupConflicts) {
    if (hasTimeOverlap(scheduleData.startTime, scheduleData.endTime, conflict.startTime, conflict.endTime)) {
      conflicts.push({
        type: 'Student Group Conflict',
        message: `Students are already scheduled for ${conflict.subject} at ${conflict.startTime}-${conflict.endTime}`,
        conflictingSchedule: conflict
      });
    }
  }

  return conflicts;
}

// Helper function to check time overlap
function hasTimeOverlap(start1, end1, start2, end2) {
  const s1 = new Date(`2000-01-01T${start1}:00`);
  const e1 = new Date(`2000-01-01T${end1}:00`);
  const s2 = new Date(`2000-01-01T${start2}:00`);
  const e2 = new Date(`2000-01-01T${end2}:00`);
  
  return s1 < e2 && s2 < e1;
}

// Get timetable for specific criteria
export async function getTimetable(req, res) {
  try {
    const { 
      department, 
      course, 
      academicYear, 
      semester, 
      section, 
      academicSession,
      term,
      faculty,
      room
    } = req.query;

    let query = { isActive: true };
    if (department) query.department = department;
    if (course) query.course = course;
    if (academicYear) query.academicYear = academicYear;
    if (semester) query.semester = semester;
    if (section) query.section = section;
    if (academicSession) query.academicSession = academicSession;
    if (term) query.term = term;
    if (faculty) query.faculty = faculty;
    if (room) query.room = room;

    const schedules = await LectureSchedule.find(query)
      .populate('department', 'name code')
      .populate('faculty', 'name email designation')
      .populate('coFaculty', 'name email designation')
      .populate('room', 'roomNumber roomName building capacity type')
      .populate('alternateRoom', 'roomNumber roomName building capacity type')
      .sort({ day: 1, startTime: 1 });

    // Group by day
    const timetable = {
      monday: schedules.filter(s => s.day === 'Monday'),
      tuesday: schedules.filter(s => s.day === 'Tuesday'),
      wednesday: schedules.filter(s => s.day === 'Wednesday'),
      thursday: schedules.filter(s => s.day === 'Thursday'),
      friday: schedules.filter(s => s.day === 'Friday'),
      saturday: schedules.filter(s => s.day === 'Saturday'),
      sunday: schedules.filter(s => s.day === 'Sunday')
    };

    res.json(timetable);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get schedule conflicts
export async function getScheduleConflicts(req, res) {
  try {
    const { academicSession, term } = req.query;
    
    let query = { isActive: true };
    if (academicSession) query.academicSession = academicSession;
    if (term) query.term = term;

    const schedules = await LectureSchedule.find(query)
      .populate('department', 'name code')
      .populate('faculty', 'name email')
      .populate('room', 'roomNumber roomName');

    const conflicts = [];

    // Check for conflicts
    for (let i = 0; i < schedules.length; i++) {
      for (let j = i + 1; j < schedules.length; j++) {
        const schedule1 = schedules[i];
        const schedule2 = schedules[j];

        // Check if same day and overlapping time
        if (schedule1.day === schedule2.day && 
            hasTimeOverlap(schedule1.startTime, schedule1.endTime, schedule2.startTime, schedule2.endTime)) {
          
          // Faculty conflict
          if (schedule1.faculty._id.toString() === schedule2.faculty._id.toString()) {
            conflicts.push({
              type: 'Faculty Conflict',
              faculty: schedule1.faculty.name,
              day: schedule1.day,
              time: `${schedule1.startTime}-${schedule1.endTime}`,
              schedules: [schedule1, schedule2]
            });
          }

          // Room conflict
          if (schedule1.room._id.toString() === schedule2.room._id.toString()) {
            conflicts.push({
              type: 'Room Conflict',
              room: schedule1.room.roomName,
              day: schedule1.day,
              time: `${schedule1.startTime}-${schedule1.endTime}`,
              schedules: [schedule1, schedule2]
            });
          }

          // Student group conflict
          if (schedule1.department._id.toString() === schedule2.department._id.toString() &&
              schedule1.course === schedule2.course &&
              schedule1.academicYear === schedule2.academicYear &&
              schedule1.semester === schedule2.semester &&
              schedule1.section === schedule2.section) {
            conflicts.push({
              type: 'Student Group Conflict',
              class: `${schedule1.course} ${schedule1.academicYear} ${schedule1.semester} ${schedule1.section}`,
              day: schedule1.day,
              time: `${schedule1.startTime}-${schedule1.endTime}`,
              schedules: [schedule1, schedule2]
            });
          }
        }
      }
    }

    res.json(conflicts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get timetable statistics
export async function getTimetableStats(req, res) {
  try {
    const { academicSession, term } = req.query;
    
    let query = { isActive: true };
    if (academicSession) query.academicSession = academicSession;
    if (term) query.term = term;

    const schedules = await LectureSchedule.find(query);
    
    const stats = {
      totalSchedules: schedules.length,
      totalHours: schedules.reduce((total, s) => total + (s.duration || 0), 0) / 60,
      byDay: {},
      byDepartment: {},
      byFaculty: {},
      byRoom: {},
      byClassType: {},
      byStatus: {}
    };

    // Group by various criteria
    schedules.forEach(schedule => {
      // By day
      stats.byDay[schedule.day] = (stats.byDay[schedule.day] || 0) + 1;
      
      // By class type
      stats.byClassType[schedule.classType] = (stats.byClassType[schedule.classType] || 0) + 1;
      
      // By status
      stats.byStatus[schedule.status] = (stats.byStatus[schedule.status] || 0) + 1;
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Bulk create schedules
export async function bulkCreateSchedules(req, res) {
  try {
    const { schedules } = req.body;
    const createdSchedules = [];
    const errors = [];

    for (const scheduleData of schedules) {
      try {
        // Check for conflicts
        const conflicts = await checkScheduleConflicts(scheduleData);
        if (conflicts.length > 0) {
          errors.push({
            schedule: scheduleData,
            error: "Conflicts detected",
            conflicts
          });
          continue;
        }

        const schedule = new LectureSchedule(scheduleData);
        await schedule.save();
        createdSchedules.push(schedule);
      } catch (error) {
        errors.push({
          schedule: scheduleData,
          error: error.message
        });
      }
    }

    res.status(201).json({
      created: createdSchedules.length,
      errors: errors.length,
      createdSchedules,
      errors
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get available time slots
export async function getAvailableTimeSlots(req, res) {
  try {
    const { day, room, faculty, department, course, academicYear, semester, section } = req.query;
    
    // Get all schedules for the given criteria
    let query = { day, isActive: true };
    if (room) query.room = room;
    if (faculty) query.faculty = faculty;
    if (department) query.department = department;
    if (course) query.course = course;
    if (academicYear) query.academicYear = academicYear;
    if (semester) query.semester = semester;
    if (section) query.section = section;

    const existingSchedules = await LectureSchedule.find(query).sort({ startTime: 1 });

    // Define working hours (8 AM to 6 PM)
    const workingHours = {
      start: "08:00",
      end: "18:00"
    };

    // Generate all possible time slots (1-hour intervals)
    const timeSlots = [];
    const start = new Date(`2000-01-01T${workingHours.start}:00`);
    const end = new Date(`2000-01-01T${workingHours.end}:00`);
    
    while (start < end) {
      const slotStart = start.toTimeString().slice(0, 5);
      start.setHours(start.getHours() + 1);
      const slotEnd = start.toTimeString().slice(0, 5);
      
      // Check if this slot is available
      const isAvailable = !existingSchedules.some(schedule => 
        hasTimeOverlap(slotStart, slotEnd, schedule.startTime, schedule.endTime)
      );
      
      timeSlots.push({
        startTime: slotStart,
        endTime: slotEnd,
        isAvailable
      });
    }

    res.json(timeSlots);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get unique subjects
export async function getUniqueSubjects(req, res) {
  try {
    const { department, course, academicYear, semester, section } = req.query;
    const match = {};
    if (department) match.department = department;
    if (course) match.course = course;
    if (academicYear) match.academicYear = academicYear;
    if (semester) match.semester = semester;
    if (section) match.section = section;
    const subjects = await LectureSchedule.distinct('subject', match);
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get unique courses
export async function getUniqueCourses(req, res) {
  try {
    const { department } = req.query;
    const match = {};
    if (department) match.department = department;
    const courses = await LectureSchedule.distinct('course', match);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get unique years
export async function getUniqueYears(req, res) {
  try {
    const { department, course } = req.query;
    const match = {};
    if (department) match.department = department;
    if (course) match.course = course;
    const years = await LectureSchedule.distinct('academicYear', match);
    res.json(years);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get unique sections
export async function getUniqueSections(req, res) {
  try {
    const { department, course, academicYear } = req.query;
    const match = {};
    if (department) match.department = department;
    if (course) match.course = course;
    if (academicYear) match.academicYear = academicYear;
    const sections = await LectureSchedule.distinct('section', match);
    res.json(sections);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}