import {Schema} from "@/components/schema";
import { Postcard } from "./postcard";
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
  letterboxd,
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
          <p className={styles.kicker}><span aria-hidden="true">✳</span> Los Angeles · USC Marshall MBA ’28</p>
          <h1 id="hero-heading" className={styles.name}>Ankit <em>Kapoor</em></h1>
          <p className={styles.pitch}>Machine learning engineer,<br/>former team lead <span>and writer.</span></p>
          <p className={styles.heroRole}>I grew up in Nagpur and studied computer science in Dubai. At Ascent, I built and led a 15-person AI team that made medical coding 10× faster. Now I’m pursuing my MBA in LA.</p>
          <div className={styles.heroActions}>
            <a className={styles.ctaPrimary} href="#work">Explore my work <span aria-hidden="true">↓</span></a>
            <Link className={styles.ctaLink} href="/resume">Résumé ↗</Link>
            {email && <a className={styles.ctaLink} href={email.href}>Email me</a>}
          </div>
          <p className={styles.available}>Open to Summer 2027 {audience?audiences[audience][0]:"AI strategy and product"} internships</p>
        </div>
        <Postcard/>
      </section>

      <section id="work" className={`container ${styles.section}`} aria-labelledby="work-heading">
        <div className={styles.firstQuestion}>
          <div>
            <p className={styles.kicker}>Five questions　/　Your call</p>
            <h2>I build things to <em>settle arguments.</em></h2>
            <p>Would you buy a song, open a café or hire the less accurate AI? Here are five decisions from my projects. Try one.</p>
          </div>
          <RecordSleeve/>
        </div>
        <h2 className={styles.sectionTitle} id="work-heading">{audience?audiences[audience][0]+" projects":<>More questions <span className="hand">I’ve chased</span></>}</h2>
        <Featured audience={audience}/>
        <div className="akDetour">
          <div><span className="hand">A small detour</span>
            <h3>Can a fruit fly predict the future?</h3>
            <p>I used the wiring of 166,691 neurons in a fruit fly’s nervous system to see whether it could forecast a time series.</p>
            <Link href="/work/flycast">Look inside FlyCast →</Link>
          </div>
          <div id="off-the-clock"><span className="hand">Off the clock</span>
            <h3>My first book came out when I was fourteen.</h3>
            <p>It was science fiction. These days I write poems and defend my position that Arrival beats Interstellar.</p>
            <div className="akRow"><a href={letterboxd} target="_blank" rel="me noopener noreferrer">My Letterboxd ↗</a><Link href="/personal">More about me →</Link></div>
          </div>
        </div>
        <Directory/>
      </section>

      {/* ---- About ------------------------------------------------------- */}
      <section id="about" className={`container ${styles.section}`} aria-labelledby="about-heading">
        <div className={styles.sectionHead}>
          <h2 id="about-heading" className={styles.sectionTitle}>
            A little more{" "}
            <span className={styles.titleHand}>
              <Hand text="about me." draw="view" />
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

        <section className="akBlock" id="thinking"><h2 className="hand">Thinking</h2>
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
