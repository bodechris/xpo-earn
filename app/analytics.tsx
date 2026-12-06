"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
const key="earn-analytics-consent-v1";
type LayerWindow=Window & {dataLayer?:unknown[]};
export function trackEarn(event:string){if(location.hostname!=="earn.biznesxpo.com"||location.pathname.startsWith("/admin")||localStorage.getItem(key)!=="yes")return;const w=window as LayerWindow;(w.dataLayer??=[]).push({event});}
export default function Analytics(){
 const path=usePathname();const [choice,setChoice]=useState<string|null>(null);const [ready,setReady]=useState(false);
 const allowed=path!==null&&!path.startsWith("/admin");
 useEffect(()=>{setChoice(localStorage.getItem(key));setReady(true);},[]);
 useEffect(()=>{if(!allowed||!ready||choice!=="yes"||location.hostname!=="earn.biznesxpo.com")return;
 const w=window as LayerWindow;if(!document.getElementById("earn-gtm")){(w.dataLayer??=[]).push({"gtm.start":Date.now(),event:"gtm.js"});const script=document.createElement("script");script.id="earn-gtm";script.async=true;script.src="https://www.googletagmanager.com/gtm.js?id=GTM-PGKNHRJ2";document.head.appendChild(script);}
 const click=(e:MouseEvent)=>{const a=(e.target as Element)?.closest("a");if(a?.classList.contains("eligibility-button"))trackEarn("check_eligibility");};
 const video=(e:Event)=>{if(e.target instanceof HTMLVideoElement)trackEarn("video_play");};
 const faq=(e:Event)=>{if(e.target instanceof HTMLDetailsElement&&e.target.open&&e.target.closest(".faq"))trackEarn("faq_open");};
 document.addEventListener("click",click);document.addEventListener("play",video,true);document.addEventListener("toggle",faq,true);
 return()=>{document.removeEventListener("click",click);document.removeEventListener("play",video,true);document.removeEventListener("toggle",faq,true);};
 },[allowed,ready,choice]);
 if(!allowed||!ready)return null;
 function save(value:string){localStorage.setItem(key,value);setChoice(value);if(value==="no"){for(const c of document.cookie.split(";")){const n=c.split("=")[0].trim();if(n==="_ga"||n.startsWith("_ga_")){document.cookie=n+"=; Max-Age=0; Path=/";document.cookie=n+"=; Max-Age=0; Path=/; Domain=.biznesxpo.com";}}if(document.getElementById("earn-gtm"))location.reload();}}
 return choice===null?<aside className="earn-cookie-banner" aria-label="Cookie preferences"><strong>Your privacy matters.</strong><p>We use optional analytics to understand how our website performs. You can accept or decline. <a href="/cookies">Cookie policy</a></p><div><button onClick={()=>save("no")}>Decline analytics</button><button onClick={()=>save("yes")}>Accept analytics</button></div></aside>:<button className="earn-cookie-settings" onClick={()=>setChoice(null)}>Cookie preferences</button>;
}
