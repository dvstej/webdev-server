import mongoose from "mongoose";
const schema=new mongoose.Schema({_id:String,course:{type:String,ref:'Course'},title:String,description:String,points:Number,due:String,available:String,until:String,group:String,displayGradeAs:String,submissionType:String,dueDate:String,availableFrom:String,availableUntil:String},{collection:"assignments"});
export default schema;
