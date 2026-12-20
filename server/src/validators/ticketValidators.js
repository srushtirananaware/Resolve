import { body,query } from 'express-validator';
export const createTicketRules=[body('title').trim().isLength({min:5,max:120}),body('description').trim().isLength({min:15,max:5000}),body('category').optional().isIn(['hardware','software','network','access','other']),body('priority').optional().isIn(['low','medium','high','critical'])];
export const statusRules=[body('status').isIn(['open','in_progress','resolved','closed']),body('resolution').optional().isString().isLength({max:3000})];
export const priorityRules=[body('priority').isIn(['low','medium','high','critical'])];
export const commentRules=[body('message').trim().isLength({min:1,max:3000}),body('isInternal').optional().isBoolean()];
export const listRules=[query('limit').optional().isInt({min:1,max:100}),query('page').optional().isInt({min:1})];