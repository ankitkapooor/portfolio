"use client";
import {Availability} from "./signals";
import Link from "next/link";
import { useState } from "react";
import {work, workCategories, workImage, type WorkItem} from "@/content/work";
import {audiences, experiments, selected, briefs, type Audience} from "@/content/decisions";
import {Lab} from "./lab";

export function Actions({item}:{item:WorkItem}){
  return <div className="akRow">
    <Availability slug={item.slug}/><a data-event="demo_open" href={item.demoUrl} target="_blank" rel="noopener noreferrer">{item.delivery==="download"?"View Mac app":"Launch demo"} ↗</a>
    {item.repositoryUrl && <a data-event="repository_open" href={item.repositoryUrl}>Source code ↗</a>}
  </div>;
}
export function Featured({audience}:{audience?:Audience}){
  const picks=audience?audiences[audience].slice(1):selected;
  return <>
    <nav aria-label="Choose a professional focus" className="akRow akFilters">
      <Link href="/#work" aria-current={!audience?"page":undefined}>Highlights</Link>
      {Object.entries(audiences).map(([key,[title]])=><Link key={key} data-event="audience_select" aria-current={audience===key?"page":undefined} href={"/"+key+"#work"}>{title}</Link>)}
      <a href="#library">All {work.length} ↓</a>
    </nav>
    <div className="akGrid">{picks.map((slug,i)=>{
      const item=work.find(w=>w.slug===slug)!;
      return <article key={slug} className="akFeature">
        <small>0{i+1}　/　{item.category}</small>
        <h3><Link href={"/work/"+slug}>{item.title}</Link></h3>
        <p>{briefs[slug]?.question??item.tagline}</p>
        <div className="akRow"><Link href={"/work/"+slug}>Explore project →</Link><Actions item={item}/></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={workImage(slug)} alt={item.title+" interface"} loading="lazy" width="1200" height="750"/>
        <Lab slug={slug}/>
      </article>;
    })}</div>
  </>;
}
export function Directory(){
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All");
  const matches=work.filter(w=>(category==="All"||w.category===category||(category==="Experiments"&&experiments.includes(w.slug)))&&
    [w.title,w.tagline,w.category,w.why,...w.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="akBlock" id="library">
    <h2>Project library</h2>
    <div className="akRow">
      <input type="search" aria-label="Search projects" placeholder="Search projects or tools" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)}>
        {["All",...workCategories,"Experiments"].map(c=><option key={c}>{c}</option>)}
      </select>
      <span role="status">{matches.length} of {work.length}</span>
      <button onClick={()=>{setQuery("");setCategory("All")}}>Reset</button>
    </div>
    {matches.map(item=><Link key={item.slug} href={"/work/"+item.slug} className="akLine">
      <strong>{item.title}</strong><span>{item.tagline}</span><span aria-hidden="true">↗</span>
    </Link>)}
  </section>;
}
