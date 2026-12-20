import { Router } from 'express';
import { allActivity } from '../controllers/ticketController.js';
import { protect } from '../middleware/authMiddleware.js';
const router=Router();router.use(protect);router.get('/',allActivity);export default router;