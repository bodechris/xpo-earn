import {allowed,equal,sign,cookie,sameOrigin} from "../../../admin/auth";
import {scryptSync} from "node:crypto";
const failures=new Map<string,{count:number,until:number}>();
export async function POST(req:Request){
 if(!sameOrigin(req))return Response.json({error:"Forbidden"},{status:403});
 const key="global";const now=Date.now();const prev=failures.get(key);
 if(prev&&prev.until>now&&prev.count>=10)return Response.json({error:"Too many attempts. Try again in 15 minutes."},{status:429});
 try{
 const raw=await req.text();if(raw.length>4096)return Response.json({error:"Invalid credentials"},{status:400});
 const {email,password}=JSON.parse(raw);const normalized=typeof email==="string"?email.trim().toLowerCase():"";
 const hash=normalized===allowed[0]?process.env.EARN_ADMIN_BODILUM_HASH:normalized===allowed[1]?process.env.EARN_ADMIN_CHRIS_HASH:undefined;
 const [salt,expected]=(hash||"").split(":");
 const actual=typeof password==="string"&&password.length<=512&&salt&&expected?scryptSync(password,salt,64).toString("hex"):"";
 if(!hash||!actual||!equal(actual,expected)){failures.set(key,{count:prev&&prev.until>now?prev.count+1:1,until:prev&&prev.until>now?prev.until:now+900000});return Response.json({error:"Invalid email or password."},{status:401});}
 failures.delete(key);return Response.json({ok:true},{headers:{"Set-Cookie":cookie(sign(normalized),28800),"Cache-Control":"no-store"}});
 }catch{return Response.json({error:"Unable to sign in."},{status:400});}
}
export async function DELETE(req:Request){if(!sameOrigin(req))return Response.json({error:"Forbidden"},{status:403});return Response.json({ok:true},{headers:{"Set-Cookie":cookie("",0)}});}
