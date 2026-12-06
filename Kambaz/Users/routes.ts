import type {Express,Request,Response} from "express";
import {randomUUID} from "node:crypto";
import * as dao from "./dao";
import Enrollment from "../Enrollments/model";
const sessions=new Map<string,string>();
const token=(req:Request)=>String(req.headers.authorization||"").replace(/^Bearer /,"");
export const currentUserId=(req:Request)=>sessions.get(token(req));
export const safe=(user:any)=>{const obj=user?.toObject?user.toObject():user;return obj?{...obj,password:""}:null;};
const login=(u:any,res:Response)=>{const t=randomUUID();sessions.set(t,String(u._id));res.json({...safe(u),token:t});};
export default function Users(app:Express){
 const create=async(req:Request,res:Response,signup=false)=>{const {username,password}=req.body;if(typeof username!=="string"||!username.trim()||typeof password!=="string"||!password){res.status(400).json({message:"Username and password required"});return null;}if(await dao.findByUsername(username)){res.status(400).json({message:"Username already taken"});return null;}try{return await dao.create({...req.body,...(signup?{role:"STUDENT"}:{})});}catch(e:any){if(e.code===11000){res.status(400).json({message:"Username already taken"});return null;}throw e;}};
 app.post("/api/users/signup",async(req,res)=>{const u=await create(req,res,true);if(u)login(u,res);});
 app.post("/api/users/signin",async(req,res)=>{const {username,password}=req.body;if(typeof username!=="string"||typeof password!=="string"){res.sendStatus(400);return;}const u=await dao.findByCredentials(username,password);if(!u){res.sendStatus(401);return;}login(u,res);});
 app.post("/api/users/profile",async(req,res)=>{const id=currentUserId(req);const u=id?await dao.findById(id):null;if(!u){res.sendStatus(401);return;}res.json(safe(u));});
 app.post("/api/users/signout",(req,res)=>{sessions.delete(token(req));res.sendStatus(204);});
 app.get("/api/users",async(req,res)=>{const filter:Record<string,unknown>={};if(typeof req.query.role==="string"&&req.query.role)filter.role=req.query.role;if(typeof req.query.name==="string"&&req.query.name){const escaped=req.query.name.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,"\\$&");const regex=new RegExp(escaped,"i");filter.$or=[{firstName:regex},{lastName:regex}];}res.json((await dao.findAll(filter)).map(safe));});
 app.get("/api/users/:id",async(req,res)=>{const u=await dao.findById(req.params.id);res.status(u?200:404).json(safe(u));});
 app.post("/api/users",async(req,res)=>{const u=await create(req,res);if(u)res.json(safe(u));});
 app.put("/api/users/:id",async(req,res)=>{const {password,...changes}=req.body;const u=await dao.update(req.params.id,{...changes,...(typeof password==="string"&&password?{password}:{})});res.status(u?200:404).json(safe(u));});
 app.delete("/api/users/:id",async(req,res)=>{await Enrollment.deleteMany({user:req.params.id});await dao.remove(req.params.id);for(const [t,id] of sessions)if(id===req.params.id)sessions.delete(t);res.sendStatus(204);});
}
