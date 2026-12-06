"use client";
import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import Icon from "./icons";
import { workNames } from "./work-categories";

export default function Signup(){
 const dialog=useRef<HTMLDialogElement>(null);
 const titleId=useId();
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const [status,setStatus]=useState(""),[busy,setBusy]=useState(false),[done,setDone]=useState(false);
 const [daily,setDaily]=useState("");
 const [weekly,setWeekly]=useState("");
 const hoursValid=daily!==""&&weekly!==""&&Number(daily)>=0.5&&Number(daily)<=24&&Number(weekly)>=0.5&&Number(weekly)<=168;
 const belowMinimum=weekly!==""&&Number(weekly)<12;
 const inconsistent=hoursValid&&(Number(weekly)>Number(daily)*7||Number(weekly)<Number(daily));
 const hoursError=belowMinimum?"A minimum of 12 recording hours per week is required.":inconsistent?(Number(weekly)>Number(daily)*7?`At ${daily} hours per day, you can record at most ${Number(daily)*7} hours per week. Adjust your daily or weekly hours.`:"Weekly hours cannot be less than your hours per working day."):"";
 const [start,setStart]=useState("next-day");
 function open(){
  const d=dialog.current;if(!d||d.open)return;
  d.removeAttribute("data-closing");d.showModal();d.scrollTop=0;
 }
 function close(){
  const d=dialog.current;if(!d?.open||d.hasAttribute("data-closing"))return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.close();return;}
  d.setAttribute("data-closing","");
  closeTimer.current=setTimeout(()=>{d.close();d.removeAttribute("data-closing");closeTimer.current=null;},700);
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setStatus("");
  try{
   const data=Object.fromEntries(new FormData(e.currentTarget));
   if(inconsistent){setStatus("Please adjust your daily or weekly recording hours.");dialog.current?.querySelector<HTMLInputElement>('input[name="weeklyHours"]')?.focus();return;}
   if(belowMinimum){setStatus("A minimum of 12 recording hours per week is required.");dialog.current?.querySelector<HTMLInputElement>('input[name="weeklyHours"]')?.focus();return;}
   const response=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
   if(!response.ok){const result=await response.json().catch(()=>null);throw new Error(response.status===400&&result?.error?result.error:"Unable to submit right now. Please try again.");}
   setDone(true);dialog.current?.scrollTo({top:0});
  }catch(err){setStatus(err instanceof Error?err.message:"Unable to submit.");}finally{setBusy(false);}
 }
 return <>
 <button type="button" className="pill signup-button" onClick={open}>Sign up <Icon direction="ne"/></button>
 <dialog ref={dialog} className="signup-dialog signup-drawer" aria-labelledby={titleId} data-lenis-prevent onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}}>
  <div className="drawer-grid">
   <div className="drawer-intro drawer-card">
    <span className="drawer-kicker">BiznesXpo Earn / Application</span>
    <h2 id={titleId}>{done?"Interest registered.":"Make more from what you already do."}</h2>
    <p>{done?"Your application has been received for review. Registration is not confirmation of acceptance.":"Tell us about yourself, your everyday work and the time you can commit to the programme."}</p>
   </div>
   <aside className="drawer-aside drawer-card">
    <button type="button" className="drawer-close pill" onClick={close} autoFocus>Close <Icon direction="close"/></button>
    <div><span className="drawer-kicker">Your next opportunity</span><h3>Real work.<br/>Real expertise.</h3><p>Record eligible hands-on tasks at your commercial workplace. You must commit to at least 12 recording hours per week. All applications and recordings are subject to review.</p></div>
   </aside>
   {!done&&<form className="drawer-form" onSubmit={submit} onChange={()=>{if(status)setStatus("");}}>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">01 / About you</span><h3>Let’s get to know you.</h3></div><div className="form-fields">
      <label>Full name<input name="name" autoComplete="name" required maxLength={120}/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
      <label>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
      <label>City and country<input name="location" required maxLength={160}/></label>
    </div></div>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">02 / Your work</span><h3>What do you do?</h3></div><div className="form-fields">
      <label>Business or workplace name<input name="business" required maxLength={160}/></label>
      <label>Eligible work category<select name="occupation" defaultValue="" required><option value="" disabled>Select your type of work</option>{workNames.map(name=><option key={name} value={name}>{name}</option>)}</select></label>
    </div></div>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">03 / Availability</span><h3>How much time can you commit?</h3><p>A minimum of 12 recording hours every week is required to participate.</p></div><div className="form-fields">
      <label>Typical recording hours per working day<input name="dailyHours" type="number" min="0.5" max="24" step="0.5" required placeholder="e.g. 2" value={daily} onChange={e=>{setDaily(e.target.value);setStatus("");}}/></label>
      <label>Consistent recording hours per week<input name="weeklyHours" type="number" min="12" max="168" step="0.5" required placeholder="e.g. 12" value={weekly} onChange={e=>{setWeekly(e.target.value);setStatus("");}} aria-invalid={inconsistent||belowMinimum} aria-describedby={titleId+"-hours"}/></label>
      <div id={titleId+"-hours"} aria-live="polite">{hoursError?<p className="availability-note" role="alert">{hoursError}</p>:hoursValid?<p className="availability-success">Your availability meets the 12-hour weekly minimum.</p>:<p className="availability-hint">For example, 3 hours per day for 4 days equals 12 hours per week.</p>}</div>
      <label>How soon can you start?<select name="start" value={start} onChange={e=>setStart(e.target.value)} required><option value="next-day">Next day after approval</option><option value="within-week">Within one week of approval</option><option value="within-two-weeks">Within two weeks of approval</option><option value="later">Later / other</option></select></label>
      {start==="later"&&<label>Expected start date or timeframe<input name="startDetails" required maxLength={160}/></label>}
    </div></div>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">04 / Confirmation</span><h3>Ready to apply?</h3></div><div className="form-fields">
      <p className="application-legal">Please read our <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy policy</a>, <a href="/cookies" target="_blank" rel="noopener noreferrer">Cookie policy</a> and <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of use</a> before applying.</p><label className="consent"><input type="checkbox" name="consent" value="yes" required/>I have read the privacy policy and agree to the website terms. I agree to be contacted about this programme and understand that recordings may be used for AI development. I will only record work I have permission to share.</label>
      <button className="pill signup-button" disabled={busy||inconsistent||belowMinimum} type="submit">{busy?"Submitting…":"Submit application"} <Icon direction="ne"/></button><p role="alert">{status}</p>
    </div></div>
   </form>}
   <aside className="drawer-card drawer-guidance"><span className="drawer-kicker">Before you apply</span><h3>Keep it genuine.</h3><p>Only record real, eligible hands-on work. Never capture confidential information or compromise safety.</p><p>After reviewing your application, we will share the next steps if your work is a fit.</p></aside>
  </div>
 </dialog>
 </>;
}
