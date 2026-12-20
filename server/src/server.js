import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

const port=process.env.PORT||5000;
connectDB().then(()=>app.listen(port,()=>console.log(`Resolve API listening on port ${port}`))).catch(error=>{console.error('Server startup failed',error);process.exit(1)});