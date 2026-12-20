import {Crate, Television, Poll} from "./readers";
import Link from "next/link";
import { instagram, poems, music, reviews } from "@/content/alter-ego";
import { letterboxd } from "@/content/about";
import s from "./page.module.css";

const description = "After Hours, issue 01. From Dune to JID to Abed Nadir, with a few poems before sleep.";
export const metadata = {
  title: "After Hours · Alter Ego", description, alternates: { canonical: "/alter-ego" },
  openGraph: {title:"After Hours · Ankit Kapoor", description}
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

export default function AlterEgo(){
  return <main id="main" className={s.issue}>
    <header className={s.front}>
      <div className={s.line}><span>Alter Ego presents</span><span>By Ankit Kapoor</span><span>No. 01</span></div>
      <h1>After <i>Hours</i></h1>
      <div className={s.art}><Cover/><span className={s.scrawl}>turn it up ↘</span></div>
      <div className={s.headline}>
        <div><small>Cover story　/　Film × Rap × TV</small>
        <h2>How did I get from <i>Dune</i> to a community college?</h2></div>
        <div><p>One desert prophecy, a JID verse and my favorite sitcom. The short answer is <em>Community</em>. Twice.</p>
        <a href="#dune">Read the story ↓</a></div>
      </div>
      <nav aria-label="Issue contents">
        <a href="#tv">TV guide</a><a href="#rotation">Records</a><a href="#vote">Film duel</a><a href="#poems">Poems</a>
      </nav>
    </header>
    <article id="dune" className={s.story}>
      <div><small>01　/　In the theater</small>
        <h2>Dune <i>I & II</i></h2>
        <p>{reviews[0]}</p>
        <a href={letterboxd} target="_blank" rel="me noopener noreferrer">My film diary on Letterboxd ↗</a></div>
      <div><small>02　/　In my headphones</small>
        <h2>Community</h2><strong>JID & Clipse</strong>
        <p>{reviews[1]}</p></div>
    </article>
    <section id="tv" className={s.tv}>
      <div><small>03　/　Back at Greendale</small>
        <h2>Previously <i>on…</i></h2>
        <p>Same title, different obsession. JID slips a film reference into a song. Abed could build an entire episode around one.</p>
        <span className={s.scribble}>Pass the remote ↘</span>
      </div>
      <Television/>
    </section>
    <section id="rotation" className={s.music}>
      <small>Side B　/　Songs I catch myself thinking about</small>
      <h2>Heavy <i>rotation</i></h2>
      <p>Pull out a record to read my notes.</p>
      <Crate/>
      <a href={music} target="_blank" rel="me noopener noreferrer">More on Rate Your Music ↗</a>
    </section>
    <section id="hereditary" className={s.double}>
      <div><small>Double feature　/　Same name, different fears</small>
      <h2>Hereditary <i>twice.</i></h2><Cover night/></div>
      <div><h3>The film · 10/10</h3><p>{reviews[2]}</p>
      <h3>The track · JID</h3><p>{reviews[3]}</p></div>
    </section>
    <section id="vote" className={s.duel}>
      <small>A hill I’ll die on　/　The sci-fi edition</small>
      <Poll/>
    </section>
    <section id="poems" className={s.poems}>
      <div><small>Last page　/　Original poems</small>
        <h2>Things I wrote when I should’ve been <i>asleep.</i></h2>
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
    <div className={s.end}><Link href="/#off-the-clock">← Portfolio</Link><span>After Hours　✳　01</span><a href="#main">Cover ↑</a></div>
  </main>;
}
