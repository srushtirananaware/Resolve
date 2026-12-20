import mongoose from 'mongoose';

const counterSchema=new mongoose.Schema({name:{type:String,required:true,unique:true},value:{type:Number,default:10000}},{versionKey:false});
export default mongoose.model('Counter',counterSchema);
