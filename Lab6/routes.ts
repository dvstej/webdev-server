import mongoose from "mongoose";
import type {Express} from "express";
import * as dao from "./dao";
export default function Lab6(app:Express){
 app.get("/lab6/status",(_req,res)=>res.json({mongo:mongoose.connection.readyState===1,configured:Boolean(process.env.DATABASE_CONNECTION_STRING),note:process.env.DATABASE_CONNECTION_STRING?"Configured":"DATABASE_CONNECTION_STRING not set"}));
 app.get("/lab6/todos",async(req,res)=>{res.json(await dao.findAll(req.query.completed==="true"?true:req.query.completed==="false"?false:undefined));});
 app.get("/lab6/todos/:id",async(req,res)=>{const t=await dao.findById(req.params.id);res.status(t?200:404).json(t);});
 app.post("/lab6/todos",async(req,res)=>{res.json(await dao.create(req.body.title,req.body.completed??req.body.done??false));});
 app.put("/lab6/todos/:id",async(req,res)=>{const changes:Record<string,unknown>={};if(req.body.title!==undefined)changes.title=req.body.title;if(req.body.completed!==undefined||req.body.done!==undefined)changes.completed=req.body.completed??req.body.done;const t=await dao.update(req.params.id,changes);res.status(t?200:404).json(t);});
 app.delete("/lab6/todos/:id",async(req,res)=>{res.json(await dao.remove(req.params.id));});
}
