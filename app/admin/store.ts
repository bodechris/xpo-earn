import "server-only";
import {readFile,appendFile,mkdir} from "node:fs/promises";
import {dirname,isAbsolute} from "node:path";
import {createHash,randomUUID} from "node:crypto";
export const statuses=["pending","approved","rejected","onboarding","active"] as const;
export type Status=typeof statuses[number];
export type Applicant={id:string;name:string;email:string;phone:string;location:string;occupation:string;business:string;dailyHours:number|null;weeklyHours:number;start:string;startDetails?:string;submittedAt:string;status:Status;note?:string};
function paths(){const file=process.env.EARN_SIGNUP_FILE;if(!file||!isAbsolute(file))throw new Error("Storage missing");return {file,events:file+".admin.jsonl"};}
async function lines(path:string){try{return (await readFile(path,"utf8")).split("\n").filter(Boolean);}catch(e){if((e as NodeJS.ErrnoException).code==="ENOENT")return [];throw e;}}
export async function applicants():Promise<Applicant[]>{const {file,events}=paths();const rows=await lines(file);const changes=new Map<string,{status:Status;note:string}>();for(const line of await lines(events)){try{const e=JSON.parse(line);changes.set(e.id,e);}catch{}}return rows.flatMap((line,i)=>{try{const x=JSON.parse(line);const id=createHash("sha256").update(i+":"+line).digest("hex").slice(0,24);const change=changes.get(id);return [{...x,id,status:change?.status||"pending",note:change?.note||""} as Applicant];}catch{return [];}}).reverse();}
export async function updateApplicant(id:string,status:Status,note:string,actor:string){const {events}=paths();await mkdir(dirname(events),{recursive:true,mode:0o700});await appendFile(events,JSON.stringify({id,status,note,actor,notificationId:randomUUID(),at:new Date().toISOString()})+"\n",{mode:0o600});}
