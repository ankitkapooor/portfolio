import {Schema} from "@/components/schema";
import { RecordSleeve } from "./record";
import { profile } from "@/content/profile";

import {
  education,
  experience,
  headline,
  highlights,
  interests,
  intro,
  languages,
  publication,
  skills,
} from "@/content/about";
import Link from "next/link";
import { Featured, Directory } from "./collection";
import { audiences, type Audience } from "@/content/decisions";
import { notes } from "@/content/notes";
import { Signature } from "@/components/signature";
import { Hand, HandText } from "@/components/hand";
import styles from "@/app/page.module.css";

const email = profile.verifiedLinks.find((link) => link.href.startsWith("mailto:"));
const socials = profile.verifiedLinks.filter((link) => !link.href.startsWith("mailto:"));


export function Home({audience}:{audience?:Audience}) {
  return (
    <main id="main" className={styles.main}>
      <Schema/>
      {/* ---- Hero -------------------------------------------------------- */}
      <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
        <div className={styles.heroText}>
          <h1 id="hero-heading" className={styles.name}>
            <Hand text={profile.name} />
          </h1>
          <p className={styles.pitch}>
            I build things to settle arguments.
          </p>
          <p className={styles.heroRole}>I led a team of 15 building healthcare AI. Now I’m an MBA student at USC Marshall. I also built a tool for a question that comes up every time an artist sells their catalog. Did they get a good deal?</p>
          <p className="akStatus">Los Angeles · MBA ’28 · Exploring Summer 2027 roles in {audience?audiences[audience][0]:"AI strategy and product"}</p>
          <div className={styles.heroActions}>
            <a className={styles.ctaPrimary} href="#work">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <Link className={styles.ctaLink} href="/resume">Résumé ↗</Link>
            {email ? (
              <a className={styles.ctaLink} href={email.href}>
                Get in touch
              </a>
            ) : null}
          </div>
        </div>
        <RecordSleeve/>
      </section>

      {/* ---- Work -------------------------------------------------------- */}
      <section id="work" className={`container ${styles.section}`} aria-labelledby="work-heading">
        <h2 className={styles.sectionTitle} id="work-heading">{audience?audiences[audience][0]+" projects":"Other questions I’ve chased"}</h2>
        <Featured audience={audience}/>
        <div className="akDetour">
          <div><span className="hand">A small detour</span>
            <h3>Can a fruit fly predict the future?</h3>
            <p>I used the wiring of 166,691 neurons in a fruit fly’s nervous system to see whether it could forecast a time series.</p>
            <Link href="/work/flycast">Look inside FlyCast →</Link>
          </div>
          <div><span className="hand">Off the clock</span>
            <h3>My first book came out when I was fourteen.</h3>
            <p>It was science fiction. These days I write poems and defend my position that Arrival beats Interstellar.</p>
            <Link href="/personal">More about me →</Link>
          </div>
        </div>
        <Directory/>
      </section>

      {/* ---- About ------------------------------------------------------- */}
      <section id="about" className={`container ${styles.section}`} aria-labelledby="about-heading">
        <div className={styles.sectionHead}>
          <h2 id="about-heading" className={styles.sectionTitle}>
            Before Marshall,{" "}
            <span className={styles.titleHand}>
              <Hand text="I built healthcare AI." draw="view" />
            </span>
          </h2>
        </div>

        <div className={styles.about}>
          <aside className={styles.aboutSide}>
          <dl className={styles.stats}>
            {highlights.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd><a href="#experience" aria-label={item.value+" "+item.label}>{item.value}</a></dd>
              </div>
            ))}
          </dl>
          <p className={styles.statsNote}>At Ascent Business Solutions, building AI for U.S. medical coding.</p>


            {intro.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? styles.aboutLead : styles.aboutText}>
                {paragraph}
              </p>
            ))}
            <dl className={styles.facts}>
              <div>
                <dt>Based in</dt>
                <dd>{headline.location}</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{languages.join(", ")}</dd>
              </div>
              <div>
                <dt>Off the clock</dt>
                <dd>{interests.join(", ")}</dd>
              </div>
            </dl>
          <Link href="/personal">Outside work →</Link></aside>

          <div className={styles.aboutMain}>
            <h3 id="experience" className={styles.blockTitle}>Experience</h3>
            <ol className={styles.timeline}>
              {experience.map((role) => (
                <li key={`${role.org}-${role.title}`} className={styles.role}>
                  <p className={`hand ${styles.period}`}>{role.period}</p>
                  <div>
                    <h4 className={styles.roleTitle}>
                      <HandText text={role.title} draw="view" />
                    </h4>
                    <p className={styles.roleOrg}>
                      {role.org} <span>· {role.place}</span>
                    </p>
                    {role.context ? <p className={styles.roleContext}>{role.context}</p> : null}
                    <ul className={styles.points}>
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className={styles.blockTitle}>Education</h3>
            <ul className={styles.timeline}>
              {education.map((entry) => (
                <li key={entry.school} className={styles.role}>
                  <p className={`hand ${styles.period}`}>{entry.period}</p>
                  <div>
                    <h4 className={styles.roleTitle}>
                      <HandText text={entry.degree} draw="view" />
                    </h4>
                    <p className={styles.roleOrg}>{entry.school}</p>
                    {entry.detail ? <p className={styles.roleContext}>{entry.detail}</p> : null}
                  </div>
                </li>
              ))}
            </ul>

            <h3 className={styles.blockTitle}>Publication</h3>
            <a className={`${styles.publication} ${styles.pubLink}`} href={publication.url} target="_blank" rel="noopener noreferrer">
              <p className={styles.pubTitle}>“{publication.title}”</p>
              <p className={styles.roleOrg}>
                {publication.authors} <span>· {publication.venue}</span>
              </p>
              <p className={styles.roleContext}>{publication.note}</p>
              <span className={styles.pubCta}>
                Read the paper (PDF) <span aria-hidden="true">↗</span>
                <span className="visuallyHidden"> (opens in a new tab)</span>
              </span>
            </a>

            <h3 className={styles.blockTitle}>Skills</h3>
            <div className={styles.skills}>
              {skills.map((group) => (
                <div key={group.label}>
                  <p className={styles.skillLabel}>{group.label}</p>
                  <ul className={styles.skillList}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Contact ----------------------------------------------------- */}
      <div className="container">

        <section className="akBlock" id="thinking"><h2>Thinking</h2>
          {notes.map(([title,,,slug])=><Link className="akLine" key={slug} href={"/thinking#"+slug}>{title} →</Link>)}
        </section>
      </div>
      <section id="contact" className={`container ${styles.contact}`} aria-labelledby="contact-heading">
        <div className={styles.contactInner}>
          <div>
            <h2 id="contact-heading" className={styles.contactTitle}>
              <Hand text="Let's build something." draw="view" />
            </h2>
            <p className={styles.contactText}>
              I’m looking for Summer 2027 internships in AI strategy and product management. I’m happy to walk through a project or discuss a problem your team is working on.
            </p>
            <div className={styles.contactLinks}>
              {email ? (
                <a className={styles.contactEmail} href={email.href}>
                  {email.href.replace("mailto:", "")}
                  <span aria-hidden="true">→</span>
                </a>
              ) : null}
              {socials.map((link) => (
                <a key={link.href} className={styles.ctaLink} href={link.href} rel="me noopener" target="_blank">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className={styles.signOff}>
            <p className={styles.signOffLabel}>Thanks for scrolling this far —</p>
            <Signature className={styles.signOffSig} draw="view" />
          </div>
        </div>
      </section>
    </main>
  );
}
