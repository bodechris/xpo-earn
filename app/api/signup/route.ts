import { randomUUID } from "node:crypto";
import { appendFile, mkdir, readFile, rmdir } from "node:fs/promises";
import { dirname, isAbsolute } from "node:path";
import { workNames } from "../../work-categories";

const normalize=(email:string)=>email.trim().toLowerCase();
const duplicateMessage="An application has already been registered with this email address. Please check your inbox or contact us for assistance.";
async function exists(path:string,email:string){
 const raw=await readFile(path,"utf8").catch((e:NodeJS.ErrnoException)=>{if(e.code==="ENOENT")return "";throw e;});
 return raw.split("\n").filter(Boolean).some(line=>{const row=JSON.parse(line);return typeof row.email==="string"&&normalize(row.email)===normalize(email);});
}
// Bounded per-process throttle for the public availability check.
let windowStart=0,checks=0;
export async function PUT(request:Request){
 try{
  const now=Date.now();if(now-windowStart>=60000){windowStart=now;checks=0;}
  if(++checks>120)return Response.json({error:"Please try again shortly."},{status:429});
  const raw=await request.text();if(raw.length>1024)return Response.json({error:"Invalid email"},{status:400});
  const {email}=JSON.parse(raw);
  if(typeof email!=="string"||email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email.trim()))return Response.json({error:"Invalid email"},{status:400});
  const path=process.env.EARN_SIGNUP_FILE;if(!path||!isAbsolute(path))return Response.json({error:"Unavailable"},{status:503});
  return Response.json({duplicate:await exists(path,email)},{headers:{"Cache-Control":"no-store"}});
 }catch{return Response.json({error:"Unable to check email"},{status:500});}
}
export async function POST(request:Request){
 try {
  const raw=await request.text();if(raw.length>12000)return Response.json({error:"Too large"},{status:413});
  const data=JSON.parse(raw);
  const limits={name:120,email:254,phone:40,location:160,occupation:160,business:160} as const;
  const fields:Record<string,string>={};
  for(const [key,max] of Object.entries(limits)){const value=data[key];if(typeof value!=="string"||value.length>max||(key!=="phone"&&!value.trim()))return Response.json({error:"Invalid application"},{status:400});fields[key]=value.trim();}
  if(!workNames.some(name=>name===fields.occupation))return Response.json({error:"Please select an eligible work category."},{status:400});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)||data.consent!=="yes")return Response.json({error:"Invalid application"},{status:400});
  const weekly=Number(data.weeklyHours);
  const daily=data.dailyHours===undefined||data.dailyHours===null||data.dailyHours===""?null:Number(data.dailyHours);
  if(typeof data.weeklyHours!=="string"||!Number.isFinite(weekly)||weekly<0||weekly>168||weekly*2%1!==0)return Response.json({error:"Enter valid weekly hours in half-hour increments."},{status:400});
  if(daily!==null&&(typeof data.dailyHours!=="string"||!Number.isFinite(daily)||daily<0.5||daily>24||daily*2%1!==0))return Response.json({error:"Enter valid estimated daily hours or leave them blank."},{status:400});
  if(weekly<12)return Response.json({error:"A minimum of 12 recording hours per week is required. Applications below this minimum cannot be accepted."},{status:400});
  if(!["next-day","within-week","within-two-weeks","later"].includes(data.start))return Response.json({error:"Please choose a start timeframe."},{status:400});
  if(data.start==="later"&&(typeof data.startDetails!=="string"||!data.startDetails.trim()||data.startDetails.length>160))return Response.json({error:"Please enter your expected start timeframe."},{status:400});
  const availability={dailyHours:daily,weeklyHours:weekly,canCommitTwelveHours:weekly>=12,start:data.start,startDetails:data.start==="later"?data.startDetails.trim():null};
  const path=process.env.EARN_SIGNUP_FILE;if(!path||!isAbsolute(path))return Response.json({error:"Storage not configured"},{status:503});
  await mkdir(dirname(path),{recursive:true,mode:0o700});
  const lock=path+".signup-lock";
  let acquired=false;
  for(let i=0;i<50;i++){try{await mkdir(lock,{mode:0o700});acquired=true;break;}catch(e){if((e as NodeJS.ErrnoException).code!=="EEXIST")throw e;await new Promise(resolve=>setTimeout(resolve,100));}}
  if(!acquired)return Response.json({error:"Please retry shortly."},{status:503});
  try{
  fields.email=normalize(fields.email);
  if(await exists(path,fields.email))return Response.json({error:duplicateMessage},{status:409});
  await appendFile(path,JSON.stringify({...fields,...availability,consent:true,policyVersion:"2026-12-06",notificationId:randomUUID(),submittedAt:new Date().toISOString()})+"\n",{encoding:"utf8",mode:0o600});
  return Response.json({ok:true},{status:201});
  }finally{await rmdir(lock);}
 }catch{return Response.json({error:"Unable to save application"},{status:500});}
}
