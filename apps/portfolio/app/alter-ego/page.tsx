import Link from "next/link";
import { instagram, poems, music, reviews } from "@/content/alter-ego";
import { letterboxd } from "@/content/about";
import s from "./page.module.css";

const description = "Ankit Kapoor’s double features. A film, a song that belongs with it, and poems from the hours in between.";
export const metadata = {
  title: "Alter Ego", description, alternates: { canonical: "/alter-ego" },
  openGraph: {title:"Alter Ego · Ankit Kapoor", description}
};

function Cover({night=false}:{night?:boolean}) {
  const ink="#15152b", sand=night?"#8e9ae8":"#ffb84b";
  return <svg aria-hidden="true" viewBox="0 0 800 350" width="100%">
    <path fill={night?"#35358b":"#fc5935"} d="M0 0h800v350H0z"/>
    <circle fill={ink} cx="504" cy="194" r="175"/>
    {Array.from({length:30},(_,i)=><circle key={i} cx="504" cy="194" r={69+i*3.4} fill="none" stroke={sand} opacity={i%5===0 ? .55 : .23}/>)}
    <circle fill={sand} cx="504" cy="194" r="63"/>
    <circle fill={ink} cx="504" cy="194" r="6"/>
    {night?<g>
      {[[72,78],[220,50],[351,23],[704,123],[747,58],[284,105]].map(([x,y])=><path key={x} transform={`translate(${x} ${y})`} fill="#fff4cd" d="M0-11L2-2 9 0 2 2 0 11-2 2-9 0-2-2Z"/>)}
      <path fill={ink} d="M0 272L156 243V157L132 163 245 75 355 163 336 156V252L800 219V350H0Z"/>
      <path fill={sand} d="M171 156L245 95 318 156H300L245 112 190 156Z"/>
      {[190,233,276].map(x=><path key={x} transform={`translate(${x} 172)`} fill={x===233?"#ff935e":sand} d="M0 0h10v16H0zM13 0h10v16H13zM0 19h10v16H0zM13 19h10v16H13z"/>)}
    </g>:<g>
      <path fill="#ffe6a3" d="M0 102Q201 149 285 216T800 145V350H0Z"/>
      <path fill={sand} d="M0 269Q250 128 382 226T800 203V350H0Z"/>
      <path fill="#cd3618" d="M0 255L265 191Q220 224 481 305L0 350Z"/>
      <path fill={ink} d="M0 314Q316 322 497 251T800 174V350H0Z"/>
      <circle cx="269" cy="167" r="5" fill={ink}/><path fill={ink} d="M265 171H273L277 196 260 194 264 181 228 183Z"/>
    </g>}
    <path fill={ink} d="M0 305h800v45H0z"/>
    <path stroke="#fff2cb" strokeWidth="13" strokeDasharray="16 16" d="M8 329H800"/>
  </svg>;
}

function Pair({second=false}:{second?:boolean}){
  const i=second?2:0;
  return <article className={s.pair} id={second?"hereditary":"dune"}>
    <div className={s.cover}>
      <Cover night={second}/>
      <p className={s.index}>{second?"02  /  Same title":"01  /  Same universe"}</p>
      <h2>{second?"What runs in the family?":"Did JID just reference Dune?"}</h2>
    </div>
    <div className={s.notes}>
      <p className={s.index}>Film　/　10 out of 10</p>
      <h3>{second?"Hereditary":"Dune, parts I & II"}</h3>
      <blockquote>{reviews[i]}</blockquote>
      <a href={letterboxd} rel="me noopener noreferrer" target="_blank">More films on Letterboxd ↗</a>
      <details open={!second}>
        <summary>{second?"On repeat · JID’s Hereditary":"On repeat · Community"} <span aria-hidden="true">＋</span></summary>
        <p className={s.index}>Track　/　{second?"JID":"JID & Clipse"}</p>
        <h3>{second?"Hereditary":"Community"}</h3>
        <blockquote>{reviews[i+1]}</blockquote>
        <a href={music} rel="me noopener noreferrer" target="_blank">My music on Rate Your Music ↗</a>
      </details>
    </div>
  </article>;
}

export default function AlterEgo(){
  return <main id="main" className={`container ${s.page}`}>
    <header className={s.mast}>
      <h1>Alter <span className="hand">Ego</span></h1>
      <div><p>I nearly started chanting in a movie theater. Then a rapper gave me an excuse to bring it up again.</p>
      <nav aria-label="Alter Ego"><a href="#dune">Film & music ↓</a><a href="#poems">Poems ↓</a></nav></div>
    </header>
    <Pair/><Pair second/>
    <section id="poems" className={s.poems}>
      <div><p className={s.index}>03　/　Original poems</p>
        <h2>In my own <span className="hand">hand.</span></h2>
        <p>I published a sci-fi novel, <em>The Book of Destiny</em>, at fourteen. These days I write poems. I even turned my handwriting into the font you see here.</p>
        <a href={instagram} target="_blank" rel="me noopener noreferrer">My poetry on Instagram ↗</a>
      </div>
      <div className={s.paper}>
        {poems.map((p,i)=><details key={p.title} name="verse" open={i===0}>
          <summary>{p.title}<span aria-hidden="true">＋</span></summary>
          <blockquote>{p.lines}</blockquote>
          <a href={p.post} target="_blank" rel="noopener noreferrer">Read the full poem ↗</a>
        </details>)}
      </div>
    </section>
    <Link href="/#off-the-clock">← Back to the portfolio</Link>
  </main>;
}
