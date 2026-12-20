"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";

export function Signals(){
  const path=usePathname();
  useEffect(()=>{
    if(navigator.doNotTrack==="1" || "globalPrivacyControl" in navigator && navigator.globalPrivacyControl) return;
    function record(event:string, destination=""){
      if(process.env.NEXT_PUBLIC_EVENTS==="1" && navigator.sendBeacon){
        navigator.sendBeacon("/api/event", JSON.stringify({event,path,destination}));
      }
    }
    function click(e:MouseEvent){
      const a=e.target instanceof Element?e.target.closest("a"):null;
      if(!a) return;
      const event=a.dataset.event || (a.protocol==="mailto:"?"contact_click":"");
      if(event) record(event,a.protocol==="mailto:"?"":a.hostname===location.hostname?a.pathname:a.hostname);
    }
    const project=path.startsWith("/work/");
    if(project) record("project_view");
    const timer=project?setTimeout(()=>{if(!document.hidden && window.scrollY>200) record("case_study_read")},30000):undefined;
    document.addEventListener("click",click);
    return ()=>{clearTimeout(timer);document.removeEventListener("click",click)};
  },[path]);
  return null;
}

export function Availability({slug}:{slug:string}){
  const [down,setDown]=useState(false);
  useEffect(()=>{
    const url=process.env.NEXT_PUBLIC_STATUS_URL;
    if(!url) return;
    const controller=new AbortController();
    fetch(url,{signal:controller.signal,credentials:"omit"}).then(r=>r.json()).then(data=>{
      if(Date.now()-data.checked<3600000)setDown(data.results[slug]===false);
    }).catch(()=>{});
    return ()=>controller.abort();
  },[slug]);
  return down?<span role="status">Demo unavailable at last check. See the project preview.</span>:null;
}
