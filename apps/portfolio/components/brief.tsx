import {Schema} from "@/components/schema";
import Link from "next/link";
import { workImage,workVideo,type WorkItem } from "@/content/work";
import { briefs,questions } from "@/content/decisions";
import { Actions } from "./collection";
import { Lab } from "./lab";

export function Brief({item}:{item:WorkItem}){
  const story=briefs[item.slug];
  return <main id="main" className="container akPage">
      <Schema slug={item.slug}/>
    <Link href="/#library">← Project library</Link>
    <p className="akStatus">{item.category}</p>
    <h1>{item.title}</h1>
    <h2>{questions[item.slug]}</h2>
    <p>{item.tagline}</p>
    <Actions item={item}/>
    {story?<><p>{story.bet}</p><Lab slug={item.slug}/></>:<p>{item.why}</p>}
    {item.delivery==="download"?
      /* eslint-disable-next-line @next/next/no-img-element */
      <img alt={item.title+" preview"} src={workImage(item.slug)} width="1200" height="750"/>:
      <video aria-label={item.title+" silent walkthrough"} poster={workImage(item.slug)} controls muted playsInline preload="none" width="1200" height="750">
        <source src={workVideo(item.slug)} type="video/webm"/>
      </video>}
    <h2>How it’s built</h2>
    {story && <p>{story.design}</p>}
    <p>{item.stack.join(" · ")}</p>
    {story && <><h2>What I’d test next</h2><p>{story.test}</p>{item.slug!=="valuelens" && <Link href={"/thinking#"+item.slug}>Read my notes →</Link>}</>}
  </main>;
}
