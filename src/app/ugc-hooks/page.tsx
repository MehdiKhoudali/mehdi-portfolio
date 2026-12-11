import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { NewsletterButton } from "@/components/newsletter-button";
import data from "./hooks.json";
import HooksLibrary, { type Hook, type App } from "./hooks-library";
import styles from "./hooks.module.css";

const hooks = data.hooks as Hook[];
const apps = data.apps as App[];
const title = `${hooks.length.toLocaleString("en-US")} UGC hooks from ${apps.length} mobile app accounts`;
const description = "The opening lines behind the most viewed TikToks of Duolingo, Cal AI, Opal, Locket and more mobile apps. Search them, copy one, film it today.";

export const metadata: Metadata = {
  title: `${title} | Mehdi Khoudali`,
  description,
  alternates: { canonical: "/ugc-hooks" },
  openGraph: { title, description, url: "/ugc-hooks" },
  twitter: { title, description },
};

const featured = ["duolingo", "calai.app", "opal", "locketcamera", "bereal", "partiful", "photoroom", "hevyapp", "widgetable", "studyfetch"];

export default function UgcHooksPage() {
  const shown = featured.map((handle) => apps.find((app) => app.handle === handle)).filter((app): app is App => Boolean(app));
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <span className="eyebrow">Free swipe file</span>
        <h1>{title}</h1>
        <p className={styles.summary}>The opening lines behind the most viewed TikToks of the apps that grew on TikTok. Search them, copy one, film it today.</p>
        <div className={styles.faces} aria-label={`Hooks from ${shown.map((app) => app.app).join(", ")} and more`}>
          <div className={styles.faceStack}>
            {shown.map((app) => (
              <Image key={app.handle} src={`/ugc-hooks/avatars/${app.handle}.jpg`} alt="" width={40} height={40} />
            ))}
          </div>
          <p>{shown.slice(0, 4).map((app) => app.app).join(", ")} and {apps.length - 4} more</p>
        </div>
      </header>
      <HooksLibrary hooks={hooks} apps={apps} />
      <section className={styles.appsSection} aria-labelledby="apps-title">
        <h2 id="apps-title">The {apps.length} apps</h2>
        <ul className={styles.appList}>
          {[...apps].sort((a, b) => b.followers - a.followers).map((app) => (
            <li key={app.handle}>
              <a href={`https://www.tiktok.com/@${app.handle}`} target="_blank" rel="noopener noreferrer">
                <Image src={`/ugc-hooks/avatars/${app.handle}.jpg`} alt="" width={40} height={40} />
                <span>
                  <strong>{app.app}</strong>
                  <small>@{app.handle}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.closing} aria-labelledby="closing-title">
        <h2 id="closing-title">Building an app?</h2>
        <p>I build mobile apps and share what works to grow them.</p>
        <div className={styles.closingActions}>
          <NewsletterButton />
          <Link prefetch={false} className="quiet-link" href="/mobile-apps">I build mobile apps <ArrowRightIcon aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
