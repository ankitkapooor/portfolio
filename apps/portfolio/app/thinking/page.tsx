import Link from "next/link";
import { notes } from "@/content/notes";
export const metadata={title:"Thinking",alternates:{canonical:"/thinking"}};
export default function Thinking(){
  return <main id="main" className="container akPage"><h1>Thinking</h1>
    {notes.map(([title,first,last,slug])=><article className="akBlock" id={slug} key={slug}>
      <h2>{title}</h2><p>{first}</p><p>{last}</p>
      <Link href={"/work/"+slug}>Explore the project →</Link>
    </article>)}
  </main>;
}
