import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRightIcon, EnvelopeClosedIcon } from "@radix-ui/react-icons";

export const metadata: Metadata = {
  title: "I build mobile apps - Mehdi Khoudali",
  description: "Mehdi Khoudali designs, builds and launches mobile apps.",
};

const contactUrl = "mailto:mehdikhoudalpro@gmail.com?subject=Mobile%20app%20project";

const skills = ["Design", "App development", "Subscriptions", "Analytics", "App Store launch"];

const heroShots = ["/apps/wumbles/01-closer.jpg", "/apps/wandwick/01-scroll-less.jpg", "/apps/wumbles/02-packs.jpg", "/apps/wandwick/03-your-feed.jpg"];

const apps = [
  {
    name: "Wumbles",
    status: "Live on the App Store",
    icon: "/apps/wumbles/icon.png",
    url: "https://apps.apple.com/us/app/wumbles-deep-questions/id6832095577",
    summary: "Conversation cards for couples, friends and family.",
    screenshots: ["01-closer", "02-packs", "03-reveal", "04-everyone", "05-streak"],
  },
  {
    name: "Wandwick",
    status: "Live on the App Store",
    icon: "/apps/wandwick/icon.png",
    url: "https://apps.apple.com/us/app/wandwick-stories-daily/id6829309820",
    summary: "Short, true stories from history, science and culture, picked around what you love.",
    screenshots: ["01-scroll-less", "02-true-stories", "03-your-feed", "04-your-taste", "05-keep-the-best", "06-daily-fact"],
  },
];

export default function MobileAppsPage() {
  return (
    <main className="detail-page">
      <header className="detail-intro">
        <h1>I build mobile apps.</h1>
        <p className="detail-summary">Have an idea? I&apos;ll design, build and launch it for you.</p>
        <a className="raised-button app-cta" href={contactUrl}>
          <EnvelopeClosedIcon aria-hidden="true" />
          <span>Tell me about your app</span>
        </a>
        <div className="hero-peek" aria-hidden="true">
          {heroShots.map((shot) => (
            <Image src={shot} alt="" width={660} height={1434} sizes="180px" priority key={shot} />
          ))}
        </div>
      </header>
      {apps.map((app) => (
        <section className="detail-section app-section" id={app.name.toLowerCase()} aria-labelledby={`${app.name}-title`} key={app.name}>
          <div className="app-heading">
            <Image className="app-icon" src={app.icon} alt="" width={64} height={64} />
            <div>
              <h2 id={`${app.name}-title`}>{app.name}</h2>
              <p className="eyebrow">{app.status}</p>
            </div>
          </div>
          <p className="prose">{app.summary}</p>
          <div className="app-screens">
            {app.screenshots.map((shot) => (
              <Image src={`/apps/${app.name.toLowerCase()}/${shot}.jpg`} alt={`${app.name} screenshot`} width={660} height={1434} sizes="220px" key={shot} />
            ))}
          </div>
          {app.url && <a className="quiet-link" href={app.url} target="_blank" rel="noopener noreferrer">View on the App Store <ArrowRightIcon aria-hidden="true" /></a>}
        </section>
      ))}
      <section className="detail-section" aria-labelledby="skills-title">
        <h2 id="skills-title">What I handle</h2>
        <ul className="stack-list">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </section>
      <section className="detail-section" aria-labelledby="contact-title">
        <h2 id="contact-title">Have an app in mind?</h2>
        <a className="raised-button" href={contactUrl}>
          <EnvelopeClosedIcon aria-hidden="true" />
          <span>Tell me about your app</span>
        </a>
      </section>
    </main>
  );
}
