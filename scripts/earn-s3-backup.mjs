import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
const bucket=process.env.EARN_BACKUP_BUCKET;
if(!bucket||!process.env.AWS_REGION)throw Error("Backup bucket or region missing");
const dir="/var/backups/xpo-earn";
const files=(await readdir(dir)).filter(n=>/^earn-\d{8}T\d{6}Z\.json\.gz$/.test(n)).sort();
if(!files.length)throw Error("No snapshots available");
const name=files.at(-1), body=await readFile(dir+"/"+name);
const client=new S3Client({region:process.env.AWS_REGION});
try{await client.send(new PutObjectCommand({Bucket:bucket,Key:"xpo-earn/"+name,Body:body,ContentType:"application/gzip",ServerSideEncryption:"AES256",ChecksumSHA256:createHash("sha256").update(body).digest("base64")}));console.log("Encrypted off-server snapshot uploaded:",name);}finally{client.destroy();}
