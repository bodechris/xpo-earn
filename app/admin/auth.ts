import "server-only";
import {createHmac,timingSafeEqual,randomBytes} from "node:crypto";
export const allowed=["bodilum@gmail.com","chris@biznesxpo.com"];
const secret=()=>{const s=process.env.EARN_ADMIN_SECRET;if(!s||s.length<32)throw new Error("Admin secret missing");return s;};
export function sign(email:string){const body=Buffer.from(JSON.stringify({email,exp:Date.now()+8*3600000,nonce:randomBytes(16).toString("hex")})).toString("base64url");return body+"."+createHmac("sha256",secret()).update(body).digest("base64url");}
export function equal(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function session(req:Request){try{const token=req.headers.get("cookie")?.split(";").map(x=>x.trim()).find(x=>x.startsWith("earn_admin="))?.slice(11);if(!token)return null;const [body,mac,...rest]=token.split(".");if(rest.length||!body||!mac||!equal(mac,createHmac("sha256",secret()).update(body).digest("base64url")))return null;const v=JSON.parse(Buffer.from(body,"base64url").toString());return allowed.includes(v.email)&&v.exp>Date.now()?v.email:null;}catch{return null;}}
export function sameOrigin(req:Request){const origin=req.headers.get("origin");return !!origin&&[ "https://admin.earn.biznesxpo.com","https://earn.biznesxpo.com",...(process.env.NODE_ENV==="development"?["http://localhost:3000","http://localhost:3003"]:[])].includes(origin);}
export const cookie=(token:string,age:number)=>"earn_admin="+token+"; Path=/; HttpOnly; SameSite=Strict; Max-Age="+age+(process.env.NODE_ENV==="production"?"; Secure":"");
