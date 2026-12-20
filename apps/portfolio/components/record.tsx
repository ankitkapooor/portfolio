"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./record.module.css";

const money = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0
});

export function RecordSleeve() {
  const [bid, setBid] = useState<"Buy" | "Pass" | null>(null);
  const [decay, setDecay] = useState(5);
  // First payment at t = 1, cash flow grows at -decay, r = 10%.
  const value = 12000000 / (10 + decay);
  const difference = value - 1000000;

  function reset() {
    setBid(null);
    setDecay(5);
  }

  return (
    <article className={styles.sleeve} aria-labelledby="record-question">
      <div className={styles.art} aria-hidden="true">
        <div className={styles.vinyl}>
          <div className={styles.label}><span>AK</span><i/>SIDE A</div>
        </div>
        <span className={styles.stamp}>AK—01<br/>33 ⅓ RPM</span>
        <span className={styles.scribble}>one more listen</span>
      </div>
      <div className={styles.story}>
        <h2 id="record-question">Would you pay $1 million for one song?</h2>
        <p>You’d own the royalties forever. Next year they’ll pay $120,000 after costs. You want a 10% return.</p>
        <div className={styles.choice} aria-label="Your call" role="group">
          {(["Buy","Pass"] as const).map(action =>
            <button key={action} aria-pressed={bid===action} onClick={()=>setBid(action)}>{action}</button>
          )}
        </div>
        {bid ? (
          <div className={styles.answer}>
            <p role="status">
              <strong>{money.format(value)}</strong>
              {difference===0 ? "Exactly the asking price." :
                money.format(Math.abs(difference)) + (difference>0 ? " above asking." : " below asking.")}
            </p>
            <label htmlFor="decay">Annual drop in royalties <b>{decay}%</b></label>
            <input id="decay" type="range" min="0" max="15" step="1" value={decay}
              aria-valuetext={decay+" percent"} onChange={e=>setDecay(Number(e.target.value))}/>
            <p>{bid==="Buy" ? "Your bid works if the song keeps its audience." : "Passing makes sense if listeners move on."} At 2% annual decline, the song is worth exactly $1 million.</p>
            <details>
              <summary>Show the math</summary>
              <p>Divide next year’s $120,000 by the discount rate plus the annual decline. At {decay}% decline, that’s $120,000 ÷ {10+decay}%. This assumes the same rate forever.</p>
            </details>
            <div className={styles.foot}>
              <Link href="/work/catalog-underwriter">Inside Catalog Underwriter →</Link>
              <button onClick={reset}>Reset</button>
            </div>
          </div>
        ) : <small>Fictional deal · <Link href="/work/catalog-underwriter">Catalog Underwriter ↗</Link></small>}
      </div>
    </article>
  );
}
