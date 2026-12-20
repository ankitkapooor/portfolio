import Link from "next/link";
import {work} from "@/content/work";
import {education, experience, skills, publication, languages, interests} from "@/content/about";
export const metadata={title:"Résumé",alternates:{canonical:"/resume"}};
export default function Resume(){
  return <main id="main" className="container akPage">
    <h1>Ankit Kapoor</h1>
    <p>Los Angeles · <a href="mailto:ankit.kapoor.2028@marshall.usc.edu">ankit.kapoor.2028@marshall.usc.edu</a></p>
    <a href="/Ankit-Kapoor.pdf" download data-event="resume_download">Download résumé (PDF) ↓</a>
    <h2>Experience</h2>{experience.map(job=><section key={job.org}><h3>{job.title} · {job.org}</h3>
      <p>{job.period} · {job.place}</p><ul>{job.points.map(pt=><li key={pt}>{pt}</li>)}</ul></section>)}
    <h2>Education</h2>{education.map(s=><p key={s.school}><strong>{s.degree}</strong> · {s.school} · {s.period}<br/>{s.detail}</p>)}
    <h2>Leadership and projects</h2>
    <h3>AVP of Technology · Marshall Graduate Student Association</h3>
    <p>2026 – Present · I work with Marshall administration to improve student life and help MBA students build AI and technology skills.</p>
    {work.filter(item=>["market-entry-war-room","bill-buster","escalation-frontier"].includes(item.slug)).map(item=>
      <section key={item.slug}><h3><Link href={"/work/"+item.slug}>{item.title} ↗</Link> · 2026</h3><p>{item.tagline}</p></section>)}
    <h2>Skills</h2>{skills.map(s=><p key={s.label}><strong>{s.label}</strong> · {s.items.join(" · ")}</p>)}
    <h2>Publication</h2><a href={publication.url}>{publication.title}</a>
    <p>{publication.authors} · {publication.venue}</p><p>{publication.note}</p>
    <h2>Languages and interests</h2>
    <p>Fluent in {languages.join(", ")}.</p><p>{interests.join(" · ")}</p>
  </main>;
}
