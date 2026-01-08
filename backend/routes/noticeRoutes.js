import { Router } from 'express';
const router = Router();
import { getAllNotice, addNotice, deleteNotice } from '../controllers/noticeController.js';

router.get('/', getAllNotice);
router.post('/', addNotice);
router.delete('/:id', deleteNotice);

export default router;
