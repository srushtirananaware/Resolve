import mongoose from 'mongoose';
import Counter from '../models/Counter.js';

export async function nextTicketNumber(){const counter=await Counter.findOneAndUpdate({name:'ticketNumber'},{$inc:{value:1}},{new:true,upsert:true,setDefaultsOnInsert:true});return `RES-${counter.value}`}
export function canViewTicket(user,ticket){if(user.role==='admin')return true;if(user.role==='employee')return String(ticket.createdBy._id||ticket.createdBy)===String(user._id);return String(ticket.assignedTo?._id||ticket.assignedTo)===String(user._id)}
export function validateTransition(current,next,role){const allowed={open:['in_progress','closed'],in_progress:['resolved','open'],resolved:['closed','open'],closed:[]};if(role==='employee')return current==='resolved'&&next==='open';return allowed[current]?.includes(next)||false}
export function validObjectId(id){return mongoose.isValidObjectId(id)}
