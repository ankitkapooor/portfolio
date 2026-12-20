"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Art } from "./card-art";
import { cards, coffees, misses, remaining, royalties, wordClue, words } from "./scenarios";
import s from "./record.module.css";

const money = new Intl.NumberFormat("en-US", {
  style:"currency",currency:"USD",maximumFractionDigits:0
});

type State = {choice:number; level:number};
const initial = cards.map(card=>({choice:-1,level:Number(card.initial)}));

function result(index:number,{choice,level}:State){
  if(index===0){
    const value=royalties(level);
    const delta=value-1000000;
    return {
      headline:money.format(value),
      note:delta===0?"Exactly the asking price.":money.format(Math.abs(delta))+(delta>0?" above asking.":" below asking."),
      label:"Annual drop in royalties", unit:"%", max:15,
      body:(choice===0?"Buy if the audience sticks around.":"Passing pays off if listeners drift away.")+" At a 2% annual decline, the deal breaks even.",
      detail:"Divide next year’s $120,000 by the 10% return plus the annual decline. This assumes royalties change at the same rate forever."
    };
  }
  if(index===1){
    const first=cards[1].choices[choice];
    const left=remaining(first,words[level]);
    return {
      headline:choice===1?"100%":"40%",
      note:"Chance of winning in two guesses if all five answers are equally likely.",
      body:choice===1?"SNARL tests S, N, R and L in one go. If none match, only FIGHT remains.":"LIGHT might win outright. If L misses, four equally likely answers compete for your last guess.",
      detail:"Try each secret word. The letters in the clue are the ones your first guess shares with the answer.",
      clue:wordClue(first,words[level])||"No matches",
      left:left.join(", ")
    };
  }
  if(index===2){
    const a=misses(0,level),b=misses(1,level);
    return {
      headline:a===b?"A tie":(a<b?"97%":"91%")+" wins",
      note:"Errors left after review · 97% bot: "+a+" · 91% bot: "+b,
      label:"Reviews per bot",unit:"",max:30,
      body:(choice===0?"The 97% bot starts with fewer errors.":"The 91% bot is better at flagging its mistakes.")+" Each bot sends its least confident answers first. Change the review budget to see which one you’d keep.",
      detail:"In these fictional queues, the 97% bot’s errors rank 1, 15 and 28. The 91% bot’s errors rank 1–8 and 10. Reviewers catch every error they see. Orange dots are unresolved mistakes."
    };
  }
  if(index===3){
    const cups=coffees(level);
    return {
      headline:cups>150?"Station wins":"Park wins",
      note:cups+" cups at the station vs. 150 at the park.",
      label:"Your share at the station", unit:"%",max:100,
      body:(choice===0?"A four-way split gets you 200 cups.":"You’d have the park to yourself.")+" Win more than 18.75% of station buyers and the busier block beats a monopoly.",
      detail:"One cup per buyer, equal profit per cup. Multiply 800 by your share. The park keeps all 150 customers. Real cafés also compete on prices, hours and loyalty."
    };
  }
  return {
    headline:choice===1?"You spotted it.":"Look at #42.",
    note:"X-ray and imaging both carry reference #42.",
    body:"They could be two parts of one service. I’d ask for an itemized explanation before treating $420 as a duplicate.",
    detail:"The bill totals $1,605. Removing one $420 line would leave $1,185, but only if the provider confirms a duplicate."
  };
}

export function RecordSleeve() {
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState(initial);
  const top=useRef<HTMLDivElement>(null);
  const touch=useRef<[number,number]|null>(null);
  const card=cards[index];
  const state=answers[index];
  const played=state.choice!==-1;
  const answer=played?result(index,state):null;
  const next=(index+1)%cards.length;
  function update(patch:Partial<State>){
    setAnswers(prev=>prev.map((entry,i)=>i===index?{...entry,...patch}:entry));
  }
  function show(i:number,fromBottom=false){
    setIndex((i+cards.length)%cards.length);
    if(fromBottom){
      top.current?.querySelectorAll<HTMLButtonElement>("nav button")[i]?.focus({preventScroll:true});
      if((top.current?.getBoundingClientRect().top??0)<0)
        top.current?.scrollIntoView({block:"start"});
    }
  }
  return <div className={s.deck} ref={top}>
    <nav className={s.topics} aria-label="Choose a question">
      {cards.map((item,i)=><button key={item.slug} aria-pressed={i===index}
        onClick={()=>show(i)}>{item.label}</button>)}
    </nav>
    <article className={s.sleeve} aria-labelledby="decision-title" key={card.slug}
      onTouchStart={event=>{
        touch.current=null;
        if(event.touches.length!==1 || (event.target as Element).closest("button,input,a,summary")) return;
        const t=event.touches[0];
        touch.current=[t.clientX,t.clientY];
      }}
      onTouchCancel={()=>{touch.current=null}}
      onTouchEnd={event=>{
        if(!touch.current) return;
        const t=event.changedTouches[0];
        const dx=t.clientX-touch.current[0],dy=t.clientY-touch.current[1];
        touch.current=null;
        if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*2) show(index+(dx<0?1:-1));
      }}>
      <Art index={index} level={state.level} played={played}/>
      <div className={s.story}>
        <h3 id="decision-title" aria-live="polite">{card.question}</h3>
        {!answer ? <>
          <p>{card.setup}</p>
          {index===4 && <span className="visuallyHidden">Room number 18, X-ray number 42, supplies number 70, imaging number 42.</span>}
          <div className={s.choice} role="group" aria-label="Your call">
            {card.choices.map((label,i)=><button key={label} onClick={()=>update({choice:i})}>{label}</button>)}
          </div>
        </> : <div className={s.answer}>
          <div className={s.picked}>You chose {card.choices[state.choice]} <button onClick={()=>update(initial[index])}>Try again</button></div>
          <p role="status"><strong>{answer.headline}</strong>{answer.note}</p>
          {answer.label && <>
            <label htmlFor="assumption">{answer.label}<b>{state.level}{answer.unit}</b></label>
            <input id="assumption" type="range" min="0" max={answer.max} step="1" value={state.level}
              aria-valuetext={state.level+answer.unit} onChange={e=>update({level:Number(e.target.value)})}/>
          </>}
          {index===1 && <>
            <label>Secret word <select value={state.level} onChange={e=>update({level:Number(e.target.value)})}>
              {words.map((word,i)=><option key={word} value={i}>{word}</option>)}
            </select></label>
            <p aria-live="polite">Clue: {answer.clue} · Possible: {answer.left}</p>
          </>}
          <p>{answer.body}</p>
          {index===4 && <blockquote>“Could you explain what each #42 charge covers and confirm whether both apply to my visit?”</blockquote>}
          <details><summary>{index===0?"Show the math":"How it works"}</summary><p>{answer.detail}</p></details>
        </div>}
        <div className={s.foot}>
          <div><small>{index===1?"Logic puzzle":"Illustrative scenario"}</small>
            <Link href={"/work/"+card.slug}>{card.title} ↗</Link>
          </div>
          <button onClick={()=>show(next,true)}>Next: {cards[next].label} →</button>
        </div>
      </div>
    </article>
  </div>;
}
