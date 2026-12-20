"use client";

import { useState } from "react";
import s from "./postcard.module.css";

const chapters = [
  ["Nagpur", "I grew up in Nagpur. At fourteen I published a science fiction novel, The Book of Destiny. Years later I came home to build healthcare AI."],
  ["Dubai", "I studied computer science at BITS Pilani, Dubai. My thesis explored whether a GPT-2 chatbot could move beyond scripted replies."],
  ["Los Angeles", "The hardest part of leading an AI team was deciding what deserved our time. That’s what brought me to business school."],
];

function Palm({x,y,scale=1}:{x:number;y:number;scale?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#152956">
    <path d="M-2 0 Q-4 38 -12 83 L-5 83 Q0 36 2 0Z"/>
    {[0,37,79,145,192,228,267,319].map(angle=>
      <path key={angle} transform={`rotate(${angle})`} d="M-2 1 Q9 -15 30 0 Q22 -3 19 -1 L15 -5 16 -1 8 -2Z"/>)}
  </g>;
}

function Panorama(){
  return <svg viewBox="0 0 600 185" aria-hidden="true" className={s.sky}>
    <defs>
      <pattern id="windows" width="7" height="8" patternUnits="userSpaceOnUse">
        <rect width="7" height="8" fill="#2144a5"/><rect x="1" y="1" width="3" height="5" fill="#93b2ed"/>
      </pattern>
      <pattern id="print" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle r=".8" cx="1" cy="1" fill="#182966" opacity=".17"/>
      </pattern>
    </defs>
    <rect width="600" height="185" fill="#f9eed3"/>
    <circle cx="470" cy="76" r="56" fill="#ff643b"/>
    <path fill="#abc6ef" d="M0 96L53 75 97 91 172 68 237 108 305 77 348 105 398 71 412 76 435 58 470 89 497 77 514 83 562 60 600 79V185H0Z"/>
    <path fill="#6287d7" d="M0 120L74 99 145 115 204 93 273 128 330 110 394 101 439 116 492 84 530 105 583 78 600 86V185H0Z"/>
    <path fill="none" stroke="#153989" strokeWidth="1.8" strokeDasharray="4 6" d="M79 67 Q179 -23 293 63 T521 47"/>
    <path fill="#193b93" transform="translate(192 22) rotate(8)" d="M-20 -5L-13 -5 -7 -2 2 -2 -7 -14 -2 -14 12 -2 Q30 0 12 3 L-3 15 -8 15 2 3 -8 3 -16 6 -19 5 -15 0Z"/>
    <g fill="#294fad">
      <path d="M25 155V121H40A54 54 0 0 1 148 121H163V155Z"/>
      <path d="M86 70V60H102V70M90 60V55H98V60M93 55V43H95V55"/>
      <path d="M35 120H154V126H35ZM38 130H151V155H38Z" fill="#faf0d3"/>
      {[42,59,76,93,110,127,144].map(x=><rect key={x} x={x} y="128" width="7" height="29"/>)}
      <path d="M181 154V104H198V154M211 154V87L231 71V154M240 154V116H259V154M319 154V77H336V154M348 154V90L365 108V154"/>
      <path d="M262 154V96H272V73H278V51H283V34H287V16H289V47H293V62H298V89H304V111H311V154Z"/>
      <path d="M372 154 Q398 123 391 81 Q425 116 404 154Z" fill="#faf0d3"/>
      <path d="M389 82 Q425 116 403 154H393L389 82Z"/>
    </g>
    <g fill="url(#windows)">
      <path d="M215 95H226V155H215ZM281 72H289V154H281ZM325 82H334V154H325Z"/>
      <path d="M436 157V108H455V157M458 157V86H463V80H474V86H480V157M485 157V99L508 91V157M516 157V115H537V157"/>
    </g>
    <path fill="#152956" d="M0 135L33 145 65 142 121 151 166 133 195 144 267 150 310 141 367 152 432 137 478 151 522 132 600 142V185H0Z"/>
    <Palm x={550} y={57} scale={1.45}/><Palm x={580} y={91} scale={.86}/><Palm x={22} y={95} scale={.78}/>
    <rect width="600" height="185" fill="url(#print)"/>
  </svg>;
}

export function Postcard(){
  const [chapter,setChapter]=useState(2);
  return <section className={s.card} aria-label="Three cities in my story">
    <Panorama/>
    <div className={s.places} role="group" aria-label="Choose a city">
      {chapters.map(([place],i)=><button key={place} aria-pressed={chapter===i}
        onClick={()=>setChapter(i)}>{place}</button>)}
    </div>
    <p aria-live="polite">{chapters[chapter][1]}</p>
  </section>;
}
