import { Router } from 'express';
const router = Router();
import { getAdminById, createFaculty, createStudent } from '../controllers/adminController.js';

router.get("/:id", getAdminById)
router.post('/faculty', createFaculty);
router.post('/students', createStudent);

export default router;
