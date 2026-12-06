import { appendFile, mkdir } from "node:fs/promises";
import { dirname, isAbsolute } from "node:path";
export const runtime="nodejs";
export async function POST(request:Request){
 try {
  const raw=await request.text();if(raw.length>12000)return Response.json({error:"Too large"},{status:413});
  const data=JSON.parse(raw);
  const limits={name:120,email:254,phone:40,location:160,occupation:160,tasks:1500} as const;
  const fields:Record<string,string>={};
  for(const [key,max] of Object.entries(limits)){const value=data[key];if(typeof value!=="string"||value.length>max||(key!=="phone"&&!value.trim()))return Response.json({error:"Invalid application"},{status:400});fields[key]=value.trim();}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)||data.consent!=="yes")return Response.json({error:"Invalid application"},{status:400});
  const path=process.env.EARN_SIGNUP_FILE;if(!path||!isAbsolute(path))return Response.json({error:"Storage not configured"},{status:503});
  await mkdir(dirname(path),{recursive:true,mode:0o700});await appendFile(path,JSON.stringify({...fields,consent:true,submittedAt:new Date().toISOString()})+"\n",{encoding:"utf8",mode:0o600});
  return Response.json({ok:true},{status:201});
 }catch{return Response.json({error:"Unable to save application"},{status:500});}
}
