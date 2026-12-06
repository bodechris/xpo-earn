"use client";
import {useState} from "react";
import Icon from "./icons";
import Signup from "./signup";

import { categories } from "./work-categories";
const work: {name:string;video?:string}[]=categories.map(c=>({...c}));
export default function EligibleWork(){
 const [selected,setSelected]=useState(4);
 const item=work[selected];
 return <>
 <section className="section work-section" id="eligibility" style={{gap:"clamp(32px,4.5vw,72px)",paddingBlock:"clamp(64px,8vw,128px)"}}>
  <div className="work-heading"><h2>Is your work eligible?</h2><p>The programme is for genuine, hands-on work performed at a commercial workplace by a registered business. Eligibility also depends on the country where you record and the specific tasks approved for participation. You must also be able to consistently record at least 12 hours per week.</p></div>
  <div className="eligibility-rules">{["Registered business","Commercial workplace","Hands-on work","12 hours per week minimum"].map((rule,i)=><div key={rule}><span>0{i+1}</span><strong>{rule}</strong></div>)}</div>
  <div className="supported-devices" style={{display:"grid",gap:24,paddingBlock:"clamp(24px,4vw,56px)",borderBlock:"1px solid #292929"}}>
   <div><h3 style={{fontSize:24,margin:"0 0 10px",letterSpacing:"-.04em"}}>Supported phones (required)</h3><p style={{margin:0}}>You must have your own compatible smartphone to record using the approved recording app.</p></div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:16}}>
    {[{name:"iPhone",model:"12 or newer",kind:"apple",color:"#8d9ba8"},{name:"Samsung Galaxy",model:"S21 or newer",kind:"samsung",color:"#9b8cae"},{name:"Google Pixel",model:"6 or newer",kind:"pixel",color:"#b8c7bb"}].map(phone=><article key={phone.kind} style={{background:"#181818",border:"1px solid #303030",borderRadius:16,padding:24,display:"flex",flexDirection:"column",gap:18}}>
     <svg viewBox="0 0 240 160" role="img" aria-label={phone.name+" illustrative phone rendering"} style={{width:"100%",height:160}}>
      <defs><linearGradient id={phone.kind+"-screen"} x1="0" y1="0" x2="1" y2="1"><stop stopColor={phone.color}/><stop offset="1" stopColor="#20242e"/></linearGradient></defs>
      <rect x="60" y="8" width="76" height="144" rx={phone.kind==="pixel"?10:15} fill={phone.color} stroke="#d0d0d0" strokeOpacity=".4"/>
      {phone.kind==="apple"?<g><rect x="66" y="15" width="35" height="36" rx="9" fill="#aeb9c3"/><circle cx="77" cy="26" r="7" fill="#161922" stroke="#69717a" strokeWidth="2"/><circle cx="90" cy="40" r="7" fill="#161922" stroke="#69717a" strokeWidth="2"/><circle cx="92" cy="23" r="2.5" fill="#eee"/></g>:phone.kind==="samsung"?<g><rect x="60" y="9" width="27" height="62" rx="8" fill="#c2b4c8"/>{[21,40,59].map(y=><circle key={y} cx="74" cy={y} r="7" fill="#171820" stroke="#746b7c" strokeWidth="2"/>)}</g>:<g><rect x="60" y="29" width="76" height="24" rx="2" fill="#24272b"/><circle cx="76" cy="41" r="7" fill="#0b0d12" stroke="#60666c" strokeWidth="2"/><circle cx="94" cy="41" r="7" fill="#0b0d12" stroke="#60666c" strokeWidth="2"/><circle cx="124" cy="41" r="3" fill="#ddd"/></g>}
      <rect x="112" y="12" width="76" height="140" rx="13" fill="#090909" stroke="#777"/><rect x="115" y="15" width="70" height="134" rx="11" fill={"url(#"+phone.kind+"-screen)"}/><path d="M115 110 Q150 35 185 65 V138 Q150 150 115 130Z" fill={phone.color} opacity=".55"/>
      {phone.kind==="apple"?<path d="M132 15 H168 V21 Q168 27 162 27 H138 Q132 27 132 21Z" fill="#090909"/>:<circle cx="150" cy="21" r="3" fill="#090909"/>}
      <rect x="139" y="143" width="22" height="2" rx="1" fill="#eee" opacity=".7"/>
     </svg>
     <div><strong style={{display:"block",fontSize:17}}>{phone.name}</strong><span style={{display:"block",color:"#ff7954",fontSize:14,marginTop:5}}>{phone.model}</span></div>
    </article>)}
   </div>
   <p style={{fontSize:14,margin:0}}>Other phones, GoPros, smart glasses and other cameras are not supported.</p>
  </div>
  <div className="work-gallery">
   <div className="work-preview">
    {item.video?<video key={item.video} src={"/assets/"+item.video} controls playsInline preload="metadata" aria-label={item.name+" recording example"}/>:<div className="no-preview"><h3>{item.name}</h3><p>This category is listed in the programme guide. A recording example is not currently available here.</p></div>}
    <div className="preview-caption"><strong>{item.name}</strong>{item.video&&<span>Example recording</span>}</div>
   </div>
   <div className="work-sidebar"><h3>Eligible work categories</h3><p>Select a category to explore.</p><div className="work-list" data-lenis-prevent>{work.map((c,i)=><button key={c.name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}><span className="category-dot"/><span>{c.name}</span>{c.video&&<Icon direction="e"/>}</button>)}</div></div>
  </div>
  <div className="work-exclusions"><h3>What is not accepted?</h3><div>{["Household tasks","Office or computer work","Staged activity"].map(t=><span key={t}><Icon direction="close"/>{t}</span>)}</div></div>
  <div className="work-apply"><p>Does your work fit these requirements, do you have a supported phone, and can you commit to at least 12 recording hours per week? Register your interest for an eligibility review.</p><Signup/></div>
 </section>
 <section className="section rejected-section" id="recording-quality">
  <div className="rejected-copy"><h2>Not every recording qualifies.</h2><p>Watch this example of a recording that would be rejected. Follow the approved recording instructions, capture genuine work clearly, and never compromise safety or privacy to obtain footage.</p><span className="reject-label"><Icon direction="close"/> Rejected recording example</span></div>
  <div className="rejected-video"><video src="/assets/bad-sample.mp4" controls playsInline preload="metadata" aria-label="Example of a rejected recording"/></div>
 </section>
 </>;
}
