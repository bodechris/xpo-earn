"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import Icon from "./icons";
import {trackEarn} from "./analytics";
import { FiCheck, FiClock, FiMail, FiFileText } from "react-icons/fi";
import { workNames } from "./work-categories";

export default function Signup(){
 const started=useRef(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const titleId=useId();
 const successTitle=useRef<HTMLHeadingElement>(null);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const [status,setStatus]=useState(""),[busy,setBusy]=useState(false),[done,setDone]=useState(false);
 const [email,setEmail]=useState("");
 const [emailState,setEmailState]=useState<"idle"|"checking"|"duplicate"|"available"|"unknown">("idle");
 useEffect(()=>{if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))return;const controller=new AbortController();const timer=setTimeout(async()=>{try{const res=await fetch("/api/signup",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({email}),signal:controller.signal});if(!res.ok)throw Error();const data=await res.json();if(!controller.signal.aborted)setEmailState(data.duplicate?"duplicate":"available");}catch{if(!controller.signal.aborted)setEmailState("unknown");}},500);return()=>{clearTimeout(timer);controller.abort();};},[email]);
 const [weekly,setWeekly]=useState("");
 const hoursValid=weekly!==""&&Number(weekly)>=12&&Number(weekly)<=168&&Number(weekly)*2%1===0;
 const belowMinimum=weekly!==""&&Number(weekly)<12;
 const hoursError=belowMinimum?"A minimum of 12 recording hours per week is required.":weekly!==""&&!hoursValid?"Enter valid weekly hours in half-hour increments (up to 168).":"";
 const [start,setStart]=useState("next-day");
 function open(){
  const d=dialog.current;if(!d||d.open)return;
  d.removeAttribute("data-closing");d.showModal();d.scrollTop=0;if(!done)trackEarn("application_open");
 }
 function close(){
  const d=dialog.current;if(!d?.open||d.hasAttribute("data-closing"))return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.close();return;}
  d.setAttribute("data-closing","");
  closeTimer.current=setTimeout(()=>{d.close();d.removeAttribute("data-closing");closeTimer.current=null;},700);
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy||emailState==="duplicate")return;setBusy(true);setStatus("");
  try{
   const data=Object.fromEntries(new FormData(e.currentTarget));
   if(belowMinimum){setStatus("A minimum of 12 recording hours per week is required.");dialog.current?.querySelector<HTMLInputElement>('input[name="weeklyHours"]')?.focus();return;}
   const response=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
   if(!response.ok){const result=await response.json().catch(()=>null);if(response.status===409){trackEarn("duplicate_application");setEmailState("duplicate");dialog.current?.querySelector<HTMLInputElement>('input[name="email"]')?.focus();}throw new Error((response.status===400||response.status===409)&&result?.error?result.error:"Unable to submit right now. Please try again.");}
   trackEarn("application_success");setDone(true);dialog.current?.scrollTo({top:0});requestAnimationFrame(()=>successTitle.current?.focus({preventScroll:true}));
  }catch(err){trackEarn("application_error");setStatus(err instanceof Error?err.message:"Unable to submit.");}finally{setBusy(false);}
 }
 return <>
 <button type="button" className="pill signup-button" onClick={open}>Sign up <Icon direction="ne"/></button>
 <dialog ref={dialog} className="signup-dialog signup-drawer" aria-labelledby={titleId} data-lenis-prevent onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}}>
  {done?<div className="earn-success-grid">
   <section className="drawer-card earn-success-main">
    <button type="button" className="drawer-close pill earn-success-close" onClick={close}>Close <Icon direction="close"/></button>
    <div className="earn-success-art" aria-hidden="true"><span className="earn-success-orbit"/><span className="earn-success-orbit orbit-two"/><div className="earn-success-document"><FiFileText/><i/><i/><i/></div><div className="earn-success-check"><svg viewBox="0 0 32 32" fill="none"><path d="m8 16 5 5L24 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1"/></svg></div></div>
    <div className="earn-success-copy"><span className="drawer-kicker">Application received</span><h2 id={titleId} ref={successTitle} tabIndex={-1}>You’re one step<br/>closer.</h2><p>Thank you for applying to BiznesXpo Earn! Your application is safely with us and is now awaiting review. We’re excited to learn more about the work you do.</p></div>
    <div className="earn-success-footer"><span><FiMail aria-hidden="true"/> Look out for an email from BiznesXpo Earn, including in your spam folder.</span><button type="button" className="pill signup-button" onClick={close}>Back to website <Icon direction="e"/></button></div>
   </section>
   <aside className="drawer-card earn-success-next"><span className="drawer-kicker">Your next steps</span><h3>Good things<br/>start here.</h3><ol className="earn-success-timeline"><li><span className="earn-step-icon complete"><FiCheck/></span><div><strong>Application received</strong><p>Successfully submitted.</p></div></li><li aria-current="step"><span className="earn-step-icon current"><FiClock/></span><div><strong>Pending review</strong><p>Our team will assess your eligibility.</p><span className="earn-review-label"><i/> Awaiting review</span></div></li><li><span className="earn-step-icon"><FiMail/></span><div><strong>Hear from us</strong><p>We’ll contact you about the next steps if your application is a fit.</p></div></li></ol><p className="earn-success-note">No action needed right now. Please wait for approval and recording instructions before you begin.</p></aside>
  </div>:<div className="drawer-grid">
   <div className="drawer-intro drawer-card">
    <span className="drawer-kicker">BiznesXpo Earn / Application</span>
    <h2 id={titleId}>Make more from what you already do.</h2>
    <p>Tell us about yourself, your everyday work and the time you can commit to the programme.</p>
   </div>
   <aside className="drawer-aside drawer-card">
    <button type="button" className="drawer-close pill" onClick={close} autoFocus>Close <Icon direction="close"/></button>
    <div><span className="drawer-kicker">Your next opportunity</span><h3>Real work.<br/>Real expertise.</h3><p>Record eligible hands-on tasks at your commercial workplace. You must commit to at least 12 recording hours per week. All applications and recordings are subject to review.</p></div>
   </aside>
   <form className="drawer-form" onSubmit={submit} onChange={()=>{if(!started.current){started.current=true;trackEarn("application_start");}if(status)setStatus("");}}>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">01 / About you</span><h3>Let’s get to know you.</h3></div><div className="form-fields">
      <label>Full name<input name="name" autoComplete="name" required maxLength={120}/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>{setEmail(e.target.value);setEmailState("idle");}} aria-invalid={emailState==="duplicate"} aria-describedby={titleId+"-email"}/></label><div id={titleId+"-email"} aria-live="polite">{emailState==="duplicate"?<p className="availability-note">An application already exists for this email. Please check your inbox or contact <a href="mailto:chris@biznesxpo.com">our team</a> for assistance.</p>:emailState==="unknown"?<p className="availability-hint">We will verify your email when you submit.</p>:null}</div>
      <label>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
      <label>City and country<input name="location" required maxLength={160}/></label>
    </div></div>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">02 / Your work</span><h3>What do you do?</h3></div><div className="form-fields">
      <label>Business or workplace name<input name="business" required maxLength={160}/></label>
      <label>Eligible work category<select name="occupation" defaultValue="" required><option value="" disabled>Select your type of work</option>{workNames.map(name=><option key={name} value={name}>{name}</option>)}</select></label>
    </div></div>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">03 / Availability</span><h3>How much time can you commit?</h3><p>A minimum of 12 recording hours every week is required to participate.</p></div><div className="form-fields">
      <label>How many hours can you consistently record per week?<input name="weeklyHours" type="number" min="12" max="168" step="0.5" required placeholder="e.g. 12" value={weekly} onChange={e=>{setWeekly(e.target.value);setStatus("");}} aria-invalid={!!hoursError} aria-describedby={titleId+"-hours"}/></label>
      <div id={titleId+"-hours"} aria-live="polite">{hoursError?<p className="availability-note" role="alert">{hoursError}</p>:hoursValid?<p className="availability-success">Your availability meets the 12-hour weekly minimum.</p>:<p className="availability-hint">Minimum: 12 hours per week. You can distribute your hours across your working days.</p>}</div>
      <label>Expected recording hours per working day (optional)<input name="dailyHours" type="number" min="0.5" max="24" step="0.5" placeholder="e.g. 3"/></label><p className="availability-hint">An estimate only. Your daily recording hours may vary.</p>
      <label>How soon can you start?<select name="start" value={start} onChange={e=>setStart(e.target.value)} required><option value="next-day">Next day after approval</option><option value="within-week">Within one week of approval</option><option value="within-two-weeks">Within two weeks of approval</option><option value="later">Later / other</option></select></label>
      {start==="later"&&<label>Expected start date or timeframe<input name="startDetails" required maxLength={160}/></label>}
    </div></div>
    <div className="drawer-card form-block"><div><span className="drawer-kicker">04 / Confirmation</span><h3>Ready to apply?</h3></div><div className="form-fields">
      <p className="application-legal">Please read our <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy policy</a>, <a href="/cookies" target="_blank" rel="noopener noreferrer">Cookie policy</a> and <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of use</a> before applying.</p><label className="consent"><input type="checkbox" name="consent" value="yes" required/>I have read the privacy policy and agree to the website terms. I agree to be contacted about this programme and understand that recordings may be used for AI development. I will only record work I have permission to share.</label>
      <button className="pill signup-button" disabled={busy||!hoursValid||emailState==="duplicate"} type="submit">{busy?"Submitting…":"Submit application"} <Icon direction="ne"/></button><p role="alert">{status}</p>
    </div></div>
   </form>
   <aside className="drawer-card drawer-guidance"><span className="drawer-kicker">Before you apply</span><h3>Keep it genuine.</h3><p>Only record real, eligible hands-on work. Never capture confidential information or compromise safety.</p><p>After reviewing your application, we will share the next steps if your work is a fit.</p></aside>
  </div>}
 </dialog>
 </>;
}
