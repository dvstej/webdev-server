import "dotenv/config";
import mongoose from "mongoose";
import {courses,modules,assignments,users,enrollments} from "./database/index";
import Course from "./Kambaz/Courses/model";
import Module from "./Kambaz/Modules/model";
import Assignment from "./Kambaz/Assignments/model";
import User from "./Kambaz/Users/model";
import Enrollment from "./Kambaz/Enrollments/model";
await mongoose.connect(process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz");
try{for(const [model,rows] of [[Course,courses],[Module,modules],[Assignment,assignments],[User,users],[Enrollment,enrollments]] as const){for(const row of rows)await model.collection.updateOne({_id:row._id} as any,{$setOnInsert:row as any},{upsert:true});console.log(model.collection.name,await model.collection.countDocuments());}}finally{await mongoose.disconnect();}
