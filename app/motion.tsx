"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function Motion(){
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  gsap.registerPlugin(ScrollTrigger,CustomEase);
  const ease=CustomEase.create("earnSignature","0.16,1,0.1,1");
  const lenis=new Lenis({duration:1.25,easing:ease,smoothWheel:true,anchors:{offset:-24}});
  const update=()=>ScrollTrigger.update();
  const tick=(time:number)=>lenis.raf(time*1000);
  lenis.on("scroll",update);gsap.ticker.add(tick);
  const ctx=gsap.context(()=>{
   gsap.from(".nav",{y:-24,autoAlpha:0,duration:1.8,ease,clearProps:"transform,opacity,visibility"});
   gsap.from(".hero-copy > h1,.hero-copy > p,.hero-copy > .hero-actions",{y:40,autoAlpha:0,duration:1.8,stagger:.09,ease,clearProps:"transform,opacity,visibility"});
   const reveal=(selector:string,trigger:Element)=>{const nodes=trigger.querySelectorAll(selector);if(nodes.length)gsap.from(nodes,{y:48,autoAlpha:0,duration:1.8,stagger:.09,ease,scrollTrigger:{trigger,start:"top 86%",once:true},clearProps:"transform,opacity,visibility"});};
   document.querySelectorAll(".programme-discovery").forEach(el=>reveal("h2,.discovery-button",el));
   document.querySelectorAll(".hero-visual").forEach(el=>gsap.from(el,{y:48,autoAlpha:0,duration:1.8,ease,scrollTrigger:{trigger:el,start:"top 94%",once:true},clearProps:"transform,opacity,visibility"}));
   document.querySelectorAll(".section").forEach(el=>{reveal(".editorial-label,h2,.offset-copy,.faq-intro,.notice,.signup-button",el);el.querySelectorAll(".metrics,.steps").forEach(group=>reveal(":scope > *",group));el.querySelectorAll("details").forEach(detail=>gsap.from(detail,{y:24,autoAlpha:0,duration:1.8,ease,scrollTrigger:{trigger:detail,start:"top 94%",once:true},clearProps:"transform,opacity,visibility"}));});
   document.querySelectorAll(".work-section,.rejected-section").forEach(el=>{el.querySelectorAll(".eligibility-rules,.work-gallery,.extra-example,.work-exclusions,.work-apply,.rejected-video").forEach(item=>gsap.from(item,{y:36,autoAlpha:0,duration:1.8,ease,scrollTrigger:{trigger:item,start:"top 92%",once:true},clearProps:"transform,opacity,visibility"}));});
   document.querySelectorAll(".feature").forEach(el=>reveal(".feature-copy",el));
   document.querySelectorAll(".big-footer").forEach(el=>{reveal(".footer-main",el);el.querySelectorAll(".footer-links,.footer-word,.big-footer small").forEach(item=>gsap.from(item,{y:35,autoAlpha:0,duration:1.8,ease,scrollTrigger:{trigger:item,start:"top 95%",once:true},clearProps:"transform,opacity,visibility"}));});
  });
  const observer=new MutationObserver(()=>{if(document.querySelector("dialog[open]"))lenis.stop();else lenis.start();});
  document.querySelectorAll("dialog").forEach(d=>observer.observe(d,{attributes:true,attributeFilter:["open"]}));
  return()=>{observer.disconnect();ctx.revert();gsap.ticker.remove(tick);lenis.destroy();};
 },[]);
 return null;
}
