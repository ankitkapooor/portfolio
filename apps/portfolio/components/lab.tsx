"use client";
import { useId, useState } from "react";
import { briefs } from "@/content/decisions";

export function Lab({slug}:{slug:string}) {
  const id=useId();
  const [level,setLevel]=useState(50);
  const [page,setPage]=useState(0);
  const [technical,setTechnical]=useState(false);
  const brief=briefs[slug];
  if(!brief) return null;
  const market=slug==="market-entry-war-room";
  const finance=slug==="valuelens";
  const evidence=["Page 1 · The patient reports pain in the right knee.","Page 2 · Arthroscopy of the right knee with partial medial meniscectomy."];
  const margin=(level-45)*0.06;
  const growth=level/1000;
  const reviewed=[46,61,68,71,79,81,84,88,93,99].filter(score=>score<level).length;
  return <div className="akLab">
    <div className="akRow"><strong>Try a simplified example</strong>
      <button type="button" aria-pressed={technical} onClick={()=>setTechnical(!technical)}>How it works</button>
    </div>
    {slug==="orthocode-ai" ? <>
      <p>Can a reviewer justify proposed CPT 29881 from this excerpt?</p>
      <div className="akRow">{["History","Procedure"].map((name,i)=><button type="button" key={name} aria-pressed={page===i} onClick={()=>setPage(i)}>{name}</button>)}</div>
      <blockquote aria-live="polite">{evidence[page]}</blockquote>
      <strong>{page?"Procedure evidence located. Review the complete chart.":"Symptoms alone cannot establish the procedure."}</strong>
    </> : <>
      <label htmlFor={id}>{market?"Weight on customer fit":finance?"Perpetual growth":"Review threshold"} · {finance?(level/10).toFixed(1):level}%</label>
      <input type="range" id={id} min="0" max="100" value={level} onChange={e=>setLevel(Number(e.target.value))}/>
      <output htmlFor={id}>{market?(margin===0?"Tie":(margin>0?"Austin":"Raleigh")+" leads by "+Math.abs(margin).toFixed(2)+" points"):finance?"$"+(5/(0.12-growth)).toFixed(2)+" per share":reviewed+" of 10 sent to review"}</output>
      <p>{market?"The remaining weight goes to cost.":finance?"Next cash flow of $5 per share, discounted at 12%.":"Only scores below the threshold go to a person."}</p>
    </>}
    <small>Illustrative inputs only. This example runs locally.</small>
    {technical && <div><p>{brief.design}</p><p>{market?"Toy score gap = 0.06 × (fit weight in percentage points − 45).":finance?"Growing perpetuity = next cash flow ÷ (discount rate − growth).":slug==="orthocode-ai"?"This example switches between two synthetic excerpts. No patient data or model calls.":"Sample scores (%): 46, 61, 68, 71, 79, 81, 84, 88, 93, 99."}</p></div>}
  </div>;
}
