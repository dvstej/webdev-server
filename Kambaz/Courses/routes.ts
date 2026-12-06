import type {Express} from "express";
import * as dao from "./dao";
import Enrollment from "../Enrollments/model";
import Module from "../Modules/model";
import Assignment from "../Assignments/model";
import {enroll} from "../Enrollments/dao";
import {currentUserId} from "../Users/routes";
export default function Routes(app:Express){
 app.get("/api/courses",async(_req,res)=>{res.json(await dao.findAll());});
 app.get("/api/courses/:id",async(req,res)=>{const row=await dao.findById(req.params.id);res.status(row?200:404).json(row);});
 app.post("/api/courses",async(req,res)=>{const row=await dao.create(req.body);const uid=currentUserId(req);if(uid)await enroll(uid,String(row._id));res.json(row);});
 app.put("/api/courses/:id",async(req,res)=>{const row=await dao.update(req.params.id,req.body);res.status(row?200:404).json(row);});
 app.delete("/api/courses/:id",async(req,res)=>{await Enrollment.deleteMany({course:req.params.id});await Module.deleteMany({course:req.params.id});await Assignment.deleteMany({course:req.params.id});res.json(await dao.remove(req.params.id));});
 
}
