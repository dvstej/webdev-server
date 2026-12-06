import mongoose from "mongoose";
const schema=new mongoose.Schema({_id:String,name:String,number:String,credits:Number,description:String,image:String,startDate:String,endDate:String,department:String,term:String},{collection:"courses"});
export default schema;
