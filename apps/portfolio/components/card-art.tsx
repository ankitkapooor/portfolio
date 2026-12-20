import s from "./record.module.css";
import { misses, words } from "./scenarios";

export function Art({index,level,played}:{index:number;level:number;played:boolean}){
  if(index===0) return <div className={s.art} aria-hidden="true">
    <div className={s.vinyl}><div className={s.label}><span>AK</span><i/>SIDE A</div></div>
    <span className={s.stamp}>AK—01<br/>33 ⅓ RPM</span>
    <span className={s.scribble}>one more listen</span>
  </div>;
  return <div className={s.illustration} aria-hidden="true">
    <svg viewBox="0 0 500 150" width="100%" fontFamily="monospace">
      {index===1 && <>
        <rect width="500" height="150" fill="#6435ac"/>
        {Array.from({length:17},(_,i)=><path key={i} d={`M${i*32} 0l-54 150`} stroke="#7851bb"/>)}
        <g transform="translate(95 18) rotate(-5 150 60)">
          {[...(played?words[level]:"?IGHT")].map((letter,i)=><g key={i} transform={`translate(${i*64} ${i===0?-5:0})`}>
            <rect x="3" y="20" width="58" height="80" rx="6" fill="#291154"/>
            <rect y="14" width="58" height="80" rx="6" fill={i?"#fff2d5":"#ffb7d1"}/>
            <text x="29" y="72" textAnchor="middle" fontSize="54" fontWeight="bold" fill="#2d1455">{letter}</text>
          </g>)}
        </g>
      </>}
      {index===2 && <>
        <rect width="500" height="150" fill="#092c36"/>
        {[0,1].map(bot=><g key={bot} transform={`translate(${bot*246+22} 0)`}>
          <text x="0" y="33" fill="#f4ffe9" fontSize="21">{bot?"91%":"97%"}　{played?misses(bot,level)+" missed":"BOT "+(bot?"B":"A")}</text>
          {Array.from({length:100},(_,i)=><circle key={i} cx={5+i%20*10.5} cy={52+Math.floor(i/20)*18} r="4"
            fill={i<misses(bot,played?level:0)?"#ff805c":"#75e4c4"}/>)}
        </g>)}
      </>}
      {index===3 && <>
        <rect width="500" height="150" fill="#f9b557"/>
        <circle cx="397" cy="47" r="37" fill="#fff6c8"/>
        <path fill="#336352" d="M0 116Q60 45 160 118Q250 88 313 116Q380 74 500 98V150H0Z"/>
        {[16,100,184,348].map((x,i)=><g key={x} transform={`translate(${x} ${i===3?16:30})`}>
          <rect y="13" width="75" height="85" fill="#fff1c9"/>
          <path d="M9 98V56H31V98M39 56H68V85H39Z" fill="#202944"/>
          <path d="M0 16H75L82 44H-7Z" fill="#fcf8ed"/>
          {[0,1,2,3,4].map(k=><path key={k} fill={i===3?"#176659":"#bc4129"} d={`M${k*15} 16h8l${k*3-6} 28h-11Z`}/>)}
          <text x="37" y="10" fontSize="16" textAnchor="middle" fill="#292134" fontWeight="bold">{i===3?"PARK":"CAFÉ"}</text>
        </g>)}
        <rect y="127" width="500" height="23" fill="#182e39"/>
        <text x="20" y="145" fontSize="17" fill="white">STATION　{played?8*level+" cups":"800 buyers"}</text>
        <text x="327" y="145" fontSize="17" fill="white">PARK　{played?"150 cups":"150 buyers"}</text>
      </>}
      {index===4 && <>
        <rect width="500" height="150" fill="#bd4938"/>
        <path d="M42 0H458V141L435 134L410 143L386 135L356 143L320 134L291 142L265 135L230 143L200 135L175 142L141 134L115 142L90 135L67 142L42 135Z" fill="#fff8e4"/>
        {["Room","X-ray","Supplies","Imaging"].map((name,i)=><g key={name} fill="#271a2e" fontSize="21" transform={`translate(68 ${27+i*29})`}>
          {(i===1||i===3)&&played&&<rect x="-6" y="-19" width="374" height="24" fill="#ffce68"/>}
          <text>{["#18","#42","#70","#42"][i]}</text><text x="84">{name}</text><text x="361" textAnchor="end">{["$680","$420","$85","$420"][i]}</text>
        </g>)}
      </>}
    </svg>
  </div>;
}
