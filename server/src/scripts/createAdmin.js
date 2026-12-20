import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';

const [name,email,password]=process.argv.slice(2);
if(!name||!email||!password||password.length<8){console.error('Usage: npm run create-admin -- "Admin Name" admin@example.com password123');process.exit(1)}
try{await mongoose.connect(process.env.MONGODB_URI);const existing=await User.findOne({email:email.toLowerCase()});if(existing){existing.role='admin';existing.isActive=true;await existing.save();console.log(`Promoted ${existing.email} to admin`)}else{const user=await User.create({name,email,password,role:'admin'});console.log(`Created admin ${user.email}`)}}catch(error){console.error(error.message);process.exitCode=1}finally{await mongoose.disconnect()}
