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
 <section className="section work-section" id="eligibility">
  <div className="work-heading"><h2>Is your work eligible?</h2><p>The programme is for genuine, hands-on work performed at a commercial workplace by a registered business. Eligibility also depends on the country where you record and the specific tasks approved for participation. You must also be able to consistently record at least 12 hours per week.</p></div>
  <div className="eligibility-rules">{["Registered business","Commercial workplace","Hands-on work","12 hours per week minimum"].map((rule,i)=><div key={rule}><span>0{i+1}</span><strong>{rule}</strong></div>)}</div>
  <div className="work-exclusions"><h3>Supported phones (required)</h3><p>You must have your own compatible smartphone to record using the approved recording app.</p><div>{["iPhone 12 or newer","Samsung Galaxy S21 or newer","Google Pixel 6 or newer"].map(phone=><span key={phone}>{phone}</span>)}</div><p>Other phones, GoPros, smart glasses and other cameras are not supported.</p></div>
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
