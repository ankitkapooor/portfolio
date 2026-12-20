import {education, experience, skills, publication} from "@/content/about";
export const metadata={title:"Résumé",alternates:{canonical:"/resume"}};
export default function Resume(){
  return <main id="main" className="container akPage">
    <h1>Ankit Kapoor</h1>
    <p>Los Angeles · <a href="mailto:ankit.kapoor.2028@marshall.usc.edu">ankit.kapoor.2028@marshall.usc.edu</a></p>
    <a href="/Ankit-Kapoor.pdf" download data-event="resume_download">Download résumé (PDF) ↓</a>
    <h2>Experience</h2>{experience.map(job=><section key={job.org}><h3>{job.title} · {job.org}</h3>
      <p>{job.period} · {job.place}</p><ul>{job.points.map(pt=><li key={pt}>{pt}</li>)}</ul></section>)}
    <h2>Education</h2>{education.map(s=><p key={s.school}><strong>{s.degree}</strong> · {s.school} · {s.period}</p>)}
    <h2>Skills</h2>{skills.map(s=><p key={s.label}>{s.items.join(" · ")}</p>)}
    <h2>Publication</h2><a href={publication.url}>{publication.title}</a>
  </main>;
}
