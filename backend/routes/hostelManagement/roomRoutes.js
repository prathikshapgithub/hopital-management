import { Router } from "express";
import {
  createRoom,
  getRoomsByHostel,
  assignStudentToRoom,
  removeStudentFromRoom
} from "../../controllers/hostelMangement/RoomController.js";

const router = Router();

router.post("/", createRoom);
router.get("/:hostelId", getRoomsByHostel);
router.post("/assign", assignStudentToRoom);
router.post("/remove", removeStudentFromRoom);

export default router;