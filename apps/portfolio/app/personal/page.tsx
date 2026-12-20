import {letterboxd} from "@/content/about";
import Link from "next/link";
export const metadata={title:"Outside work",alternates:{canonical:"/personal"}};
export default function Personal(){
  return <main id="main" className="container akPage"><h1>Outside work</h1>
    <h2>Writing</h2><p>I published a science fiction novel, <em>The Book of Destiny</em>, when I was fourteen. These days I write poetry. Even the lettering on this site comes from my handwriting.</p>
    <h2>Films and music</h2><p>Two films I keep coming back to are <em>Dead Poets Society</em> and <em>The Shawshank Redemption</em>. I’ll take <em>Arrival</em> over <em>Interstellar</em>. On my headphones, there’s a good chance it’s Kendrick, JID or Pusha T.</p>
    <a href={letterboxd} target="_blank" rel="me noopener noreferrer">See my films and ratings on Letterboxd ↗</a>
    <h2>Side questions</h2><p>Can a fruit fly predict the future? How much information does a five-letter guess give you?</p>
    <div className="akRow"><Link href="/work/flycast">FlyCast →</Link><Link href="/work/wordle-solver">Wordle Solver →</Link></div>
  </main>;
}
