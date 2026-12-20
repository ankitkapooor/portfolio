import { Menu } from "./menu";
import Link from "next/link";
import { primaryNav } from "@/content/site";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./theme-toggle";
import { Hand } from "@/components/hand";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.wordmark} href="/" aria-label={`${profile.name}, home`}>
          <span className={styles.name}>
            <Hand text={profile.name} />
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.list}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link className={styles.link} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle /><Menu/>
        </nav>
      </div>
    </header>
  );
}
