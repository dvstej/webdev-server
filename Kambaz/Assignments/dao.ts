import model from "./model";
import {randomUUID} from "node:crypto";
export const findAll=(filter:Record<string,unknown>={})=>model.find(filter);
export const findById=(id:string)=>model.findById(id);
export const create=(value:Record<string,unknown>)=>model.create({...value,_id:randomUUID()});
export const update=(id:string,value:Record<string,unknown>)=>{const {_id,__v,...changes}=value;return model.findByIdAndUpdate(id,{$set:changes},{new:true,runValidators:true});};
export const remove=(id:string)=>model.deleteOne({_id:id});
