import { emailHtml } from "./earn-email-template.mjs";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { readFile, appendFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { isAbsolute } from "node:path";
const file=process.env.EARN_SIGNUP_FILE,from=process.env.EARN_MAIL_FROM,admin=process.env.EARN_MAIL_ADMIN,region=process.env.AWS_REGION;
if(!file||!isAbsolute(file)||!from||!admin||!region)throw Error("Mail configuration missing");
const logos=await Promise.all(["light","dark"].map(async variant=>({RawContent:await readFile(new URL("../public/bx_horizontal_logo_"+variant+".png",import.meta.url)),FileName:"biznesxpo-"+variant+".png",ContentType:"image/png",ContentDisposition:"INLINE",ContentId:"bx-logo-"+variant,ContentTransferEncoding:"BASE64"})));
const client=new SESv2Client({region,maxAttempts:2});
const journal=file+".mail.jsonl";
async function read(path){try{return (await readFile(path,"utf8")).split("\n").filter(Boolean).flatMap(line=>{try{return [JSON.parse(line)]}catch{return []}})}catch(e){if(e.code==="ENOENT")return [];throw e}}
const sent=new Set((await read(journal)).map(x=>x.key));
const rows=await read(file);
let failed=false;
const jobs=[];
for(const a of rows){
 if(typeof a.notificationId!=="string")continue;
 const messages=[
 {kind:"admin",to:admin,subject:"New BiznesXpo Earn application",body:"A new application is ready for review.\n\nOpen https://admin.earn.biznesxpo.com/admin to view the details."},
 {kind:"applicant",to:a.email,subject:"We received your BiznesXpo Earn application",body:"Thank you for applying to BiznesXpo Earn.\n\nYour application has been received and will be reviewed for eligibility, including the minimum commitment of 12 recording hours per week. This is not confirmation of acceptance. Please do not begin recording until you receive approval and instructions.\n\nIf your application is a fit, we will contact you with the next steps.\n\nQuestions? Contact chris@biznesxpo.com.\n\nBiznesXpo Earn"}
 ];
 for(const m of messages)jobs.push({...m,key:a.notificationId+":"+m.kind});
}
const rawRows=(await readFile(file,"utf8").catch(e=>{if(e.code==="ENOENT")return "";throw e})).split("\n").filter(Boolean);
const applicants=new Map();
rawRows.forEach((line,i)=>{try{applicants.set(createHash("sha256").update(i+":"+line).digest("hex").slice(0,24),JSON.parse(line));}catch{}});
const states=new Map();
const copy={pending:["Pending review","Your application has returned to pending review."],approved:["Approved","Your application has been approved for the next stage. Please wait for onboarding instructions before recording."],rejected:["Application update","Thank you for your interest. Your application has not been accepted at this time."],onboarding:["Onboarding","Your application has moved to onboarding. We will contact you with the requirements and next steps. Please do not start recording until instructed."],active:["Active participant","Your participant status is now active. Follow the recording and submission instructions provided to you."]};
for(const e of await read(file+".admin.jsonl")){
 const previous=states.get(e.id)||"pending";states.set(e.id,e.status);
 if(previous===e.status||typeof e.notificationId!=="string"||!Object.hasOwn(copy,e.status))continue;
 const a=applicants.get(e.id);if(!a)continue;
 const [title,body]=copy[e.status];
 jobs.push({key:e.notificationId+":status-applicant",kind:"status-applicant",to:a.email,subject:"BiznesXpo Earn — "+title,body:body+"\n\nQuestions? Contact chris@biznesxpo.com.\n\nBiznesXpo Earn"});
 jobs.push({key:e.notificationId+":status-admin",kind:"status-admin",to:admin,subject:"BiznesXpo Earn — status changed",body:"An application moved from "+previous+" to "+e.status+".\n\nReview the application at https://admin.earn.biznesxpo.com/admin"});
}
console.log("Pending notifications:",jobs.filter(m=>!sent.has(m.key)).length);
for(const m of jobs){
  const key=m.key;if(sent.has(key))continue;
  try{const result=await client.send(new SendEmailCommand({FromEmailAddress:from,Destination:{ToAddresses:[m.to]},ReplyToAddresses:[admin],Content:{Simple:{Attachments:logos,Subject:{Data:m.subject,Charset:"UTF-8"},Body:{Text:{Data:m.body,Charset:"UTF-8"},Html:{Data:emailHtml(m).replaceAll("https://earn.biznesxpo.com/bx_horizontal_logo_light.png","cid:bx-logo-light").replaceAll("https://earn.biznesxpo.com/bx_horizontal_logo_dark.png","cid:bx-logo-dark"),Charset:"UTF-8"}}}}}),{abortSignal:AbortSignal.timeout(20000)});
  await appendFile(journal,JSON.stringify({key,messageId:result.MessageId,at:new Date().toISOString()})+"\n",{mode:0o600});sent.add(key);console.log("SES accepted:",m.kind,result.MessageId);
  }catch(e){failed=true;console.error("Notification delivery failed:",m.kind,e.name,e.$metadata?.httpStatusCode||"");}
}
client.destroy();if(failed)process.exitCode=1;
