import type {Express} from "express";
import * as dao from "./dao";

export default function Routes(app:Express){
 app.get("/api/assignments",async(_req,res)=>{res.json(await dao.findAll());});
 app.get("/api/assignments/:id",async(req,res)=>{const row=await dao.findById(req.params.id);res.status(row?200:404).json(row);});
 app.post("/api/assignments",async(req,res)=>{const row=await dao.create(req.body);res.json(row);});
 app.put("/api/assignments/:id",async(req,res)=>{const row=await dao.update(req.params.id,req.body);res.status(row?200:404).json(row);});
 app.delete("/api/assignments/:id",async(req,res)=>{res.json(await dao.remove(req.params.id));});
 app.get("/api/courses/:courseId/assignments",async(req,res)=>{res.json(await dao.findAll({course:req.params.courseId}));});
 app.post("/api/courses/:courseId/assignments",async(req,res)=>{res.json(await dao.create({...req.body,course:req.params.courseId}));});
}
