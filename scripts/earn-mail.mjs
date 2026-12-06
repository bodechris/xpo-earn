import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { readFile, appendFile } from "node:fs/promises";
import { isAbsolute } from "node:path";
const file=process.env.EARN_SIGNUP_FILE,from=process.env.EARN_MAIL_FROM,admin=process.env.EARN_MAIL_ADMIN,region=process.env.AWS_REGION;
if(!file||!isAbsolute(file)||!from||!admin||!region)throw Error("Mail configuration missing");
const client=new SESv2Client({region,maxAttempts:2});
const journal=file+".mail.jsonl";
async function read(path){try{return (await readFile(path,"utf8")).split("\n").filter(Boolean).flatMap(line=>{try{return [JSON.parse(line)]}catch{return []}})}catch(e){if(e.code==="ENOENT")return [];throw e}}
const sent=new Set((await read(journal)).map(x=>x.key));
const rows=await read(file);
let failed=false;
for(const a of rows){
 if(typeof a.notificationId!=="string")continue;
 const messages=[
 {kind:"admin",to:admin,subject:"New BiznesXpo Earn application",body:"A new application is ready for review.\n\nOpen https://admin.earn.biznesxpo.com/admin to view the details."},
 {kind:"applicant",to:a.email,subject:"We received your BiznesXpo Earn application",body:"Thank you for applying to BiznesXpo Earn.\n\nYour application has been received and will be reviewed for eligibility, including the minimum commitment of 12 recording hours per week. This is not confirmation of acceptance. Please do not begin recording until you receive approval and instructions.\n\nIf your application is a fit, we will contact you with the next steps.\n\nQuestions? Contact chris@biznesxpo.com.\n\nBiznesXpo Earn"}
 ];
 for(const m of messages){
  const key=a.notificationId+":"+m.kind;if(sent.has(key))continue;
  try{const result=await client.send(new SendEmailCommand({FromEmailAddress:from,Destination:{ToAddresses:[m.to]},ReplyToAddresses:[admin],Content:{Simple:{Subject:{Data:m.subject,Charset:"UTF-8"},Body:{Text:{Data:m.body,Charset:"UTF-8"}}}}}),{abortSignal:AbortSignal.timeout(20000)});
  await appendFile(journal,JSON.stringify({key,messageId:result.MessageId,at:new Date().toISOString()})+"\n",{mode:0o600});sent.add(key);
  }catch(e){failed=true;console.error("Notification delivery failed:",m.kind,e.name);}
 }
}
client.destroy();if(failed)process.exitCode=1;
