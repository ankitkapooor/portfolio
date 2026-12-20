"use client";
import {useState} from "react";
import s from "./page.module.css";

const shows = [["Community","9.5","Community is my favorite sitcom of all time, and the entire credit goes to Abed Nadir. He’s a near perfect character and I love how Dan Harmon uses his meta-schtick to lend a unique dimension to the show without making it feel forced. I love going back to it over and over again because of how layered the humor is- every time I resolve a new joke or reference I had missed before it feels like being rewarded for knowing the culture."],["BoJack Horseman","9.5","There were three distinct points in the show where I had to pause the autoplay and sit in silence just to process the gut-punch that the story had landed, which is an insane thing to say for an animated show where animals talk like humans. You see yourself in Bojack and you hate that that’s the case."],["The Midnight Gospel","9","It dives deep, deep into philosophy and grief. It speaks to me because the authenticity of the show is rooted in conversations. I’m someone who loves talking, and conversation is the real protagonist of the show."]];
const records = [["Count Me Out","Kendrick Lamar","This is my favorite Kendrick song of all time. Mr. Morale and the Big Steppers crescendos with this song for me, right at the cusp of Kendrick shedding the “performance” of someone who has it all together into someone raw and broken like the rest of us. Absolutely beautiful. "],["Birds Don’t Sing","Clipse","Knowing The Clipse’s journey as rappers, the song means that much more to me because Pusha’s music over the years has given me an opportunity to exist with him through his art. I shed a tear by the end of this track."],["Like Him","Tyler, The Creator","I’ve been saying since 2022 that Kendrick’s Mr. Morale and The Big Steppers is a classic album, the effects of which will reverberate in hip-hop for a long time to come. Tyler’s Chromakopia, specifically Like Him, is proof of this theory."]];

export function Television(){
  const [index,tune]=useState(0);
  const [name,rating,note]=shows[index];
  return <div className={s.set}>
    <div className={s.screen} aria-live="polite">
      <small>CH 0{index+1}　●　{rating}/10</small>
      <h3>{name}</h3>
      <p>{note}</p>
    </div>
    <div className={s.remote}>
      <strong>Change channel</strong>
      {shows.map(([title],i)=><button key={title} aria-label={"Channel "+(i+1)+", "+title} aria-pressed={i===index} onClick={()=>tune(i)}>0{i+1}</button>)}
    </div>
  </div>
}

export function Crate(){
  const [index,pick]=useState(0);
  return <div className={s.crate}>
    <div className={s.sleeves}>
      {records.map(([song,artist],i)=><button key={song} onClick={()=>pick(i)} aria-pressed={i===index}>
        <span aria-hidden="true">0{i+1}</span><b>{song}</b><small>{artist}</small>
      </button>)}
    </div>
    <div aria-live="polite"><h3>{records[index][0]}</h3><p>{records[index][2]}</p></div>
  </div>
}

export function Poll(){
  const [choice,choose]=useState("");
  return <div className={s.poll}>
    <h2>One IMAX screening. What are we watching?</h2>
    <p>Pick one to see where I stand.</p>
    {["Arrival","Interstellar"].map(title=><button key={title} onClick={()=>choose(title)} aria-pressed={choice===title}>{title}</button>)}
    <div aria-live="polite">{choice&&<><h3>{choice==="Arrival"?"We agree.":"I’m taking Arrival."}</h3>
      <p>I gave them both a 9.5. What tips it for me? In <em>Arrival</em>, the real protagonist of an alien invasion movie is language.</p></>}</div>
  </div>
}
