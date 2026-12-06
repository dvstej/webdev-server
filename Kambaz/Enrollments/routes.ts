import type {Express} from "express";
import * as dao from "./dao";
import {currentUserId,safe} from "../Users/routes";
import * as courses from "../Courses/dao";
export default function Enrollments(app:Express){
 app.get("/api/enrollments",async(_req,res)=>{res.json(await dao.findAll());});
 app.get("/api/courses/:cid/users",async(req,res)=>{res.json((await dao.findUsersForCourse(req.params.cid)).map(safe));});
 app.get("/api/users/:uid/courses",async(req,res)=>{const uid=req.params.uid==="current"?currentUserId(req):req.params.uid;if(!uid){res.sendStatus(401);return;}res.json(await dao.findCoursesForUser(uid));});
 app.post("/api/users/:uid/courses",async(req,res)=>{const uid=req.params.uid==="current"?currentUserId(req):req.params.uid;if(!uid){res.sendStatus(401);return;}const c=await courses.create(req.body);await dao.enroll(uid,String(c._id));res.json(c);});
 app.post("/api/users/:uid/courses/:cid",async(req,res)=>{const uid=req.params.uid==="current"?currentUserId(req):req.params.uid;if(!uid){res.sendStatus(401);return;}res.json(await dao.enroll(uid,req.params.cid));});
 app.delete("/api/users/:uid/courses/:cid",async(req,res)=>{const uid=req.params.uid==="current"?currentUserId(req):req.params.uid;if(!uid){res.sendStatus(401);return;}res.json(await dao.unenroll(uid,req.params.cid));});
}
