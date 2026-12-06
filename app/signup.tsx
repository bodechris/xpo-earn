"use client";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Icon from "./icons";
export default function Signup(){
 const dialog=useRef<HTMLDialogElement>(null);
 const [status,setStatus]=useState(""),[busy,setBusy]=useState(false),[done,setDone]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setStatus("");
  try {const data=Object.fromEntries(new FormData(e.currentTarget));const response=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});if(!response.ok)throw new Error("Unable to submit right now. Please try again.");setDone(true);}catch(err){setStatus(err instanceof Error?err.message:"Unable to submit.");}finally{setBusy(false);}
 }
 return <><button type="button" className="pill signup-button" onClick={()=>dialog.current?.showModal()}>Sign up <Icon direction="ne"/></button><dialog ref={dialog} className="signup-dialog" data-lenis-prevent onClick={e=>{if(e.target===dialog.current)dialog.current?.close();}}><div className="dialog-inner"><button type="button" className="close-dialog" aria-label="Close signup" onClick={()=>dialog.current?.close()}><Icon direction="close"/></button><h2>{done?"Interest registered.":"Join the programme."}</h2>{done?<p>Your application has been received for review. Registration is not confirmation of acceptance.</p>:<><p>Tell us a little about yourself and the work you do.</p><form onSubmit={submit}><label>Full name<input name="name" autoComplete="name" required maxLength={120}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label><label>City and country<input name="location" required maxLength={160}/></label><label>Occupation / type of work<input name="occupation" required maxLength={160}/></label><label>Tasks you could record<textarea name="tasks" required maxLength={1500} rows={3}/></label><label className="consent"><input type="checkbox" name="consent" value="yes" required/>I agree to be contacted about this programme and understand that recordings may be used for AI development. I will only record work I have permission to share.</label><button className="pill signup-button" disabled={busy} type="submit">{busy?"Submitting…":"Submit application"} <Icon direction="ne"/></button><p role="alert">{status}</p></form></>}</div></dialog></>;
}
