import { Router } from "express";
import {
  createLectureSchedule,
  getAllLectureSchedules,
  getLectureScheduleById,
  updateLectureSchedule,
  deleteLectureSchedule,
  getTimetable,
  getScheduleConflicts,
  getTimetableStats,
  bulkCreateSchedules,
  getAvailableTimeSlots,
  getUniqueSubjects,
  getUniqueCourses,
  getUniqueYears,
  getUniqueSections
} from "../../controllers/collegeManagement/LectureScheduleController.js";

const router = Router();

// Basic CRUD operations
router.post("/", createLectureSchedule);
router.get("/", getAllLectureSchedules);
router.get("/:id", getLectureScheduleById);
router.put("/:id", updateLectureSchedule);
router.delete("/:id", deleteLectureSchedule);

// Timetable and scheduling
router.get("/timetable/view", getTimetable);
router.get("/conflicts", getScheduleConflicts);
router.get("/stats", getTimetableStats);
router.get("/available-slots", getAvailableTimeSlots);

// Bulk operations
router.post("/bulk", bulkCreateSchedules);

// Unique value endpoints for dynamic dropdowns
router.get("/unique-subjects", getUniqueSubjects);
router.get("/unique-courses", getUniqueCourses);
router.get("/unique-years", getUniqueYears);
router.get("/unique-sections", getUniqueSections);

export default router;