import { Router } from 'express';
import { analytics,createUser,dashboard,listUsers,updateUser } from '../controllers/adminController.js';
import { authorize,protect } from '../middleware/authMiddleware.js';
import { body } from 'express-validator';
import { validate } from '../middleware/validateMiddleware.js';
const router=Router();router.use(protect);router.get('/dashboard',dashboard);router.get('/users',authorize('admin'),listUsers);router.post('/users',authorize('admin'),[body('name').trim().isLength({min:2,max:80}),body('email').isEmail().normalizeEmail(),body('password').isLength({min:8,max:72}),body('role').isIn(['employee','agent','admin'])],validate,createUser);router.patch('/users/:id',authorize('admin'),updateUser);router.get('/analytics',authorize('admin'),analytics);export default router;