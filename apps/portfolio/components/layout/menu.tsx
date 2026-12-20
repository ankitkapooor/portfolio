"use client";
import Link from "next/link";
import { useRef } from "react";
import { primaryNav } from "@/content/site";
import styles from "./site-header.module.css";

export function Menu(){
  const ref=useRef<HTMLDetailsElement>(null);
  return <details className={styles.menu} ref={ref}
    onBlur={e=>{if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false}}
    onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus()}}}>
    <summary>Menu <span aria-hidden="true">＋</span></summary>
    <div>{primaryNav.map(item=><Link key={item.href} href={item.href}
      onClick={()=>{if(ref.current)ref.current.open=false}}>{item.label}</Link>)}</div>
  </details>
}
