import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

function setToken(res,user){const token=jwt.sign({sub:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'1d'});res.cookie('resolve_token',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:process.env.COOKIE_SAME_SITE||'lax',maxAge:24*60*60*1000,path:'/'});}
export const register=asyncHandler(async(req,res)=>{const {name,email,password,department}=req.body;const exists=await User.findOne({email});if(exists)return res.status(409).json({success:false,message:'An account with this email already exists'});const user=await User.create({name,email,password,department,role:'employee'});setToken(res,user);sendSuccess(res,'Account created successfully',{user},201)});
export const login=asyncHandler(async(req,res)=>{const {email,password}=req.body;const user=await User.findOne({email}).select('+password');if(!user||!(await user.comparePassword(password)))return res.status(401).json({success:false,message:'Invalid email or password'});if(!user.isActive)return res.status(403).json({success:false,message:'Your account has been deactivated'});setToken(res,user);sendSuccess(res,'Signed in successfully',{user})});
export const logout=asyncHandler(async(req,res)=>{res.clearCookie('resolve_token',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:process.env.COOKIE_SAME_SITE||'lax',path:'/'});sendSuccess(res,'Signed out successfully',{})});
export const me=asyncHandler(async(req,res)=>sendSuccess(res,'Current user',{user:req.user}));