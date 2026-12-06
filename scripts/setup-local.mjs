import { mkdir, writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { randomBytes, scryptSync } from "node:crypto";
const dir=resolve(".earn-local");
await mkdir(dir,{recursive:true,mode:0o700});
const password=randomBytes(16).toString("base64url");
const hash=()=>{const salt=randomBytes(16).toString("hex");return salt+":"+scryptSync(password,salt,64).toString("hex");};
const lines=[
 'EARN_SIGNUP_FILE='+JSON.stringify(resolve(dir,"applications.jsonl").replace(/\\/g,"/")),
 'EARN_ADMIN_SECRET='+randomBytes(32).toString("hex"),
 'EARN_ADMIN_BODILUM_HASH='+hash(),
 'EARN_ADMIN_CHRIS_HASH='+hash(),
 'AWS_REGION=eu-west-1',
 'EARN_MAIL_FROM=',
 'EARN_MAIL_ADMIN=',
 'EARN_BACKUP_BUCKET='
];
try{
 await writeFile(".env.local",lines.join("\n")+"\n",{flag:"wx",mode:0o600});
 console.log("Local environment created. Save this LOCAL password securely:",password);
 console.log("Login: bodilum@gmail.com or chris@biznesxpo.com");
}catch(e){
 if(e.code!=="EEXIST")throw e;
 console.error(".env.local already exists; left unchanged. Back it up and rename it before running this setup again.");
 process.exitCode=1;
}
