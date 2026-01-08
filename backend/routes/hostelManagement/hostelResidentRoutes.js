import { Router } from "express";
import {
  createHostelResident,
  getAllHostelResidents,
  getHostelResidentById,
  updateHostelResident,
  deleteHostelResident,
  getResidentsByHostel,
  getResidentsByStudent,
  getHostelStatistics
} from "../../controllers/hostelMangement/HostelResidentController.js";

const router = Router();

// Create a new hostel resident
router.post("/", createHostelResident);

// Get all hostel residents
router.get("/", getAllHostelResidents);

// Get hostel statistics
router.get("/stats", getHostelStatistics);

// Get residents by hostel
router.get("/hostel/:hostelId", getResidentsByHostel);

// Get residents by student
router.get("/student/:studentId", getResidentsByStudent);

// Get resident by ID
router.get("/:id", getHostelResidentById);

// Update hostel resident
router.put("/:id", updateHostelResident);

// Delete hostel resident
router.delete("/:id", deleteHostelResident);

export default router; 