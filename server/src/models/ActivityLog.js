import mongoose from 'mongoose';

const activityLogSchema=new mongoose.Schema({ticket:{type:mongoose.Schema.Types.ObjectId,ref:'Ticket',required:true,index:true},performedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',default:null},action:{type:String,required:true},oldValue:{type:String,default:''},newValue:{type:String,default:''},description:{type:String,required:true,maxlength:300}},{timestamps:true,versionKey:false});
export default mongoose.model('ActivityLog',activityLogSchema);