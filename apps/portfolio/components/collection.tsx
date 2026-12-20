"use client";
import {Availability} from "./signals";
import Link from "next/link";
import { useState } from "react";
import {work, workCategories, workImage, type WorkItem} from "@/content/work";
import {audiences, experiments, selected, questions, type Audience} from "@/content/decisions";
const hooks: Record<string,string> = {
  "orthocode-ai":"At work, I had to choose between easier radiology charts and the bigger opportunity in surgery. We went with surgery.",
  "market-entry-war-room":"Austin edged out Raleigh in my gym expansion model. Then I looked at what the model couldn’t see.",
  "exception-engine":"I used 600 recorded assessments to explore where policy rules end and a human needs to step in.",
  valuelens:"Start with a stock price and work backwards to find out what the market believes about a company."
};

export function Actions({item}:{item:WorkItem}){
  return <div className="akRow">
    <Availability slug={item.slug}/><a data-event="demo_open" href={item.demoUrl} target="_blank" rel="noopener noreferrer">{item.delivery==="download"?"View Mac app":"Launch demo"} ↗</a>
    {item.repositoryUrl && <a data-event="repository_open" href={item.repositoryUrl}>Source code ↗</a>}
  </div>;
}
export function Featured({audience}:{audience?:Audience}){
  const picks=audience?audiences[audience].slice(1):selected;
  return <>
    <div className="akGrid">{picks.map(slug=>{
      const item=work.find(w=>w.slug===slug)!;
      return <article key={slug} className="akFeature">
        <div className="akIntro">
        <small>{item.title}　/　{item.category}</small>
        <h3><Link href={"/work/"+slug}>{questions[slug]}</Link></h3>
        <p>{hooks[slug]??item.tagline}</p>
        <div className="akRow"><Link href={"/work/"+slug}>See {item.title} →</Link><Actions item={item}/></div>
        </div>
        <Link href={"/work/"+slug} aria-label={"View "+item.title}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={workImage(slug)} alt={item.title+" interface"} loading="lazy" width="1200" height="750"/>
        </Link>

      </article>;
    })}</div>
    <nav aria-label="Choose a professional focus" className="akRow akFilters">
      <Link href="/#work" aria-current={!audience?"page":undefined}>Highlights</Link>
      {Object.entries(audiences).map(([key,[title]])=><Link key={key} data-event="audience_select" aria-current={audience===key?"page":undefined} href={"/"+key+"#work"}>{title}</Link>)}
      <a href="#library">Browse library ↓</a>
    </nav>

  </>;
}
export function Directory(){
  const [expanded,setExpanded]=useState(false);
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All");
  const matches=work.filter(w=>(category==="All"||w.category===category||(category==="Experiments"&&experiments.includes(w.slug)))&&
    [questions[w.slug],w.title,w.tagline,w.category,w.why,...w.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="akBlock" id="library">
    <h2 className="hand">Pick a question</h2>
    <div className="akRow">
      <input type="search" aria-label="Search projects" placeholder="Search questions and projects" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)}>
        {["All",...workCategories,"Experiments"].map(c=><option key={c}>{c}</option>)}
      </select>
      <span role="status">{!expanded&&!query&&category==="All"?"3 shown":matches.length+" matches"} · {work.length} total</span>
      <button onClick={()=>{setQuery("");setCategory("All")}}>Reset</button>
    </div>
    {(expanded||query||category!=="All"?matches:matches.filter(w=>!selected.includes(w.slug)).slice(0,3)).map(item=><Link key={item.slug} href={"/work/"+item.slug} className="akLine">
      <strong>{questions[item.slug]}</strong><span>{item.title}</span><span aria-hidden="true">↗</span>
    </Link>)}
    {!query && category==="All" && <div className="akRow"><button aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?"Show fewer":"Show all "+work.length+" projects ↓"}</button></div>}
  </section>;
}
