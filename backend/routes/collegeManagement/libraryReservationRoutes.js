import { Router } from "express";
import {
  getLibraryReservations,
  addReservation,
  updateReservation,
  deleteReservation
} from "../../controllers/collegeManagement/LibraryReservationController.js";

const router = Router();

router.get("/", getLibraryReservations);
router.post("/", addReservation);
router.patch("/:id", updateReservation);
router.delete("/:id", deleteReservation);

export default router; 