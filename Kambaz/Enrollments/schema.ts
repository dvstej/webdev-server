import mongoose from "mongoose";
const schema=new mongoose.Schema({_id:String,user:{type:String,ref:'User'},course:{type:String,ref:'Course'},grade:Number,letterGrade:String,enrollmentDate:Date,status:{type:String,default:'ENROLLED'}},{collection:"enrollments"});
schema.index({user:1,course:1},{unique:true});
export default schema;
