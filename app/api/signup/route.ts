import { appendFile, mkdir } from "node:fs/promises";
import { dirname, isAbsolute } from "node:path";

export async function POST(request:Request){
 try {
  const raw=await request.text();if(raw.length>12000)return Response.json({error:"Too large"},{status:413});
  const data=JSON.parse(raw);
  const limits={name:120,email:254,phone:40,location:160,occupation:160,business:160,tasks:1500} as const;
  const fields:Record<string,string>={};
  for(const [key,max] of Object.entries(limits)){const value=data[key];if(typeof value!=="string"||value.length>max||(key!=="phone"&&!value.trim()))return Response.json({error:"Invalid application"},{status:400});fields[key]=value.trim();}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)||data.consent!=="yes")return Response.json({error:"Invalid application"},{status:400});
  const daily=Number(data.dailyHours),weekly=Number(data.weeklyHours);
  if(typeof data.dailyHours!=="string"||typeof data.weeklyHours!=="string"||!Number.isFinite(daily)||!Number.isFinite(weekly)||daily<0.5||daily>24||weekly<0.5||weekly>168||daily*2%1!==0||weekly*2%1!==0)return Response.json({error:"Enter valid daily and weekly hours in half-hour increments."},{status:400});
  if(weekly>daily*7)return Response.json({error:`At ${daily} hours per day, the maximum is ${daily*7} hours per week. Please adjust your availability.`},{status:400});
  if(weekly<daily)return Response.json({error:"Weekly hours cannot be less than your hours per working day."},{status:400});
  if(!["yes","no"].includes(data.tenHours)||(data.tenHours==="yes")!==(weekly>=10))return Response.json({error:"Please make sure your weekly hours match your answer about the 10-hour commitment."},{status:400});
  if(!["next-day","within-week","within-two-weeks","later"].includes(data.start))return Response.json({error:"Please choose a start timeframe."},{status:400});
  if(data.start==="later"&&(typeof data.startDetails!=="string"||!data.startDetails.trim()||data.startDetails.length>160))return Response.json({error:"Please enter your expected start timeframe."},{status:400});
  const availability={dailyHours:daily,weeklyHours:weekly,canCommitTenHours:data.tenHours==="yes",start:data.start,startDetails:data.start==="later"?data.startDetails.trim():null};
  const path=process.env.EARN_SIGNUP_FILE;if(!path||!isAbsolute(path))return Response.json({error:"Storage not configured"},{status:503});
  await mkdir(dirname(path),{recursive:true,mode:0o700});await appendFile(path,JSON.stringify({...fields,...availability,consent:true,submittedAt:new Date().toISOString()})+"\n",{encoding:"utf8",mode:0o600});
  return Response.json({ok:true},{status:201});
 }catch{return Response.json({error:"Unable to save application"},{status:500});}
}
