import mongoose from "mongoose";
const schema=new mongoose.Schema({_id:String,username:{type:String,required:true,unique:true},password:{type:String,required:true,select:false},firstName:{type:String,default:''},lastName:{type:String,default:''},email:{type:String,default:''},role:{type:String,default:'STUDENT'},loginId:{type:String,default:''},section:{type:String,default:''},lastActivity:{type:String,default:''},totalActivity:{type:String,default:''}},{collection:"users"});
export default schema;
