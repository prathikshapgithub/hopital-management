import { Router } from 'express';
const router = Router();
import { adminFacultyLogin } from '../controllers/adminFacultyAuthController.js';
import { studentLogin } from '../controllers/studentAuthController.js';

router.post('/admin-faculty', adminFacultyLogin);

router.post('/student', studentLogin);

export default router;
