import { Router } from 'express';
import { register,login,logout,me } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';
import { registerRules,loginRules } from '../validators/authValidators.js';
const router=Router();router.post('/register',registerRules,validate,register);router.post('/login',loginRules,validate,login);router.post('/logout',logout);router.get('/me',protect,me);export default router;