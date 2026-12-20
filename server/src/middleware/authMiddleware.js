import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect=asyncHandler(async(req,res,next)=>{const token=req.cookies.resolve_token||req.headers.authorization?.replace(/^Bearer\s+/i,'');if(!token)return res.status(401).json({success:false,message:'Authentication required'});let payload;try{payload=jwt.verify(token,process.env.JWT_SECRET)}catch{return res.status(401).json({success:false,message:'Invalid or expired session'})}const user=await User.findById(payload.sub);if(!user||!user.isActive)return res.status(401).json({success:false,message:'Account unavailable'});req.user=user;next()});
export const authorize=(...roles)=>(req,res,next)=>{if(!roles.includes(req.user.role))return res.status(403).json({success:false,message:'You do not have permission to perform this action'});next()};