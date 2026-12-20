import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/authRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import { errorHandler,notFound } from './middleware/errorMiddleware.js';

const app=express();app.use(helmet());app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173',credentials:true}));app.use(express.json({limit:'1mb'}));app.use(express.urlencoded({extended:true}));app.use(cookieParser());if(process.env.NODE_ENV!=='test')app.use(morgan('dev'));app.use('/api/v1/auth',rateLimit({windowMs:15*60*1000,limit:100,standardHeaders:true,legacyHeaders:false}));app.get('/api/v1/health',(req,res)=>res.json({success:true,message:'Resolve API is running'}));app.use('/api/v1/auth',authRoutes);app.use('/api/v1/tickets',ticketRoutes);app.use('/api/v1/admin',adminRoutes);app.use('/api/v1/activity',activityRoutes);app.use(notFound);app.use(errorHandler);export default app;