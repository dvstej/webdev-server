import model from "./model";
import "../Users/model";
import "../Courses/model";
export const findAll=()=>model.find();
export const findUsersForCourse=async(course:string)=>(await model.find({course}).populate("user")).map(e=>e.user).filter(Boolean);
export const findCoursesForUser=async(user:string)=>(await model.find({user}).populate("course")).map(e=>e.course).filter(Boolean);
export const enroll=(user:string,course:string)=>model.findOneAndUpdate({user,course},{$setOnInsert:{_id:user+"-"+course,enrollmentDate:new Date(),status:"ENROLLED"}},{upsert:true,new:true});
export const unenroll=(user:string,course:string)=>model.deleteMany({user,course});
