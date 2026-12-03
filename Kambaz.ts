import type { Express } from "express";
import { randomUUID } from "node:crypto";
import courses from "./database/courses.json";
import modules from "./database/modules.json";
import assignments from "./database/assignments.json";
import enrollments from "./database/enrollments.json";
import users from "./database/users.json";
export default function Kambaz(app: Express) {
 const db: Record<string, any[]> = { courses, modules, assignments, enrollments };
 for (const [name, rows] of Object.entries(db)) {
  app.get(`/api/${name}`, (_req,res)=>res.json(rows));
  app.post(`/api/${name}`, (req,res)=>{const row={...req.body,_id:randomUUID()};rows.push(row);res.json(row);});
  app.put(`/api/${name}/:id`, (req,res)=>{const i=rows.findIndex(x=>x._id===req.params.id);if(i<0){res.sendStatus(404);return;} rows[i]={...rows[i],...req.body,_id:rows[i]._id};res.json(rows[i]);});
  app.delete(`/api/${name}/:id`, (req,res)=>{const i=rows.findIndex(x=>x._id===req.params.id);if(i<0){res.sendStatus(404);return;}rows.splice(i,1);res.sendStatus(204);});
 }
 for(const name of ["modules","assignments"]){
  app.get(`/api/courses/:courseId/${name}`,(req,res)=>res.json(db[name].filter(x=>x.course===req.params.courseId)));
  app.post(`/api/courses/:courseId/${name}`,(req,res)=>{const row={...req.body,course:req.params.courseId,_id:randomUUID()};db[name].push(row);res.json(row);});
 }
 app.get("/api/users/:uid/courses",(req,res)=>res.json(courses.filter(c=>enrollments.some(e=>e.user===req.params.uid&&e.course===c._id))));
 app.post("/api/users/:uid/courses",(req,res)=>{const row={...req.body,_id:randomUUID()};courses.push(row);enrollments.push({_id:randomUUID(),user:req.params.uid,course:row._id});res.json(row);});
 app.post("/api/users/:uid/courses/:cid",(req,res)=>{if(!enrollments.some(e=>e.user===req.params.uid&&e.course===req.params.cid))enrollments.push({_id:randomUUID(),user:req.params.uid,course:req.params.cid});res.sendStatus(204);});
 app.delete("/api/users/:uid/courses/:cid",(req,res)=>{const i=enrollments.findIndex(e=>e.user===req.params.uid&&e.course===req.params.cid);if(i>=0)enrollments.splice(i,1);res.sendStatus(204);});
 const sessions=new Map<string,string>();
 const token=(req:any)=>String(req.headers.authorization||"").replace(/^Bearer /,"");
 const safe=(u:any)=>({...u,password:""});
 const login=(u:any,res:any)=>{const t=randomUUID();sessions.set(t,u._id);res.json({...safe(u),token:t});};
 app.get("/api/users",(_req,res)=>res.json(users.map(safe)));
 app.post("/api/users",(req,res)=>{const u={...users[0],...req.body,_id:randomUUID()};users.push(u);res.json(safe(u));});
 app.post("/api/users/signin",(req,res)=>{const u=users.find(u=>u.username===req.body.username&&u.password===req.body.password);if(!u){res.sendStatus(401);return;}login(u,res);});
 app.post("/api/users/signup",(req,res)=>{if(!req.body.username||!req.body.password||users.some(u=>u.username===req.body.username)){res.sendStatus(400);return;}const u={...users[0],_id:randomUUID(),username:req.body.username,password:req.body.password,firstName:"",lastName:"",email:"",role:"STUDENT"};users.push(u);login(u,res);});
 app.post("/api/users/profile",(req,res)=>{const u=users.find(u=>u._id===sessions.get(token(req)));if(!u){res.sendStatus(401);return;}res.json(safe(u));});
 app.post("/api/users/signout",(req,res)=>{sessions.delete(token(req));res.sendStatus(204);});
 app.put("/api/users/:id",(req,res)=>{const u=users.find(u=>u._id===req.params.id&&u._id===sessions.get(token(req)));if(!u){res.sendStatus(403);return;}const {password,_id,...changes}=req.body;Object.assign(u,changes,password?{password}:{});res.json(safe(u));});
}
