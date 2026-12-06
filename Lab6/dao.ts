import model from "./model";
import {randomUUID} from "node:crypto";
export const findAll=(completed?:boolean)=>model.find(completed===undefined?{}:{completed});
export const findById=(id:string)=>model.findById(id);
export const create=(title:string,completed=false)=>model.create({_id:randomUUID(),title,completed});
export const update=(id:string,changes:Record<string,unknown>)=>model.findByIdAndUpdate(id,{$set:changes},{new:true,runValidators:true});
export const remove=(id:string)=>model.deleteOne({_id:id});
