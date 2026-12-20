import { body } from 'express-validator';
export const registerRules=[body('name').trim().isLength({min:2,max:80}),body('email').trim().isEmail().normalizeEmail(),body('password').isLength({min:8,max:72}),body('department').optional().isString().isLength({max:80})];
export const loginRules=[body('email').trim().isEmail().normalizeEmail(),body('password').isString().notEmpty()];