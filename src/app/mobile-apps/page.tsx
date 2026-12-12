import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownIcon, ArrowTopRightIcon, EnvelopeClosedIcon } from "@radix-ui/react-icons";
import { AppScreens } from "@/components/app-screens";
import { CopyEmail } from "@/components/copy-email";

export const metadata: Metadata = {
  title: "I build iPhone apps - Mehdi Khoudali",
  description: "Mehdi Khoudali designs, builds and launches iPhone apps. Three of his own are live on the App Store.",
};

const email = "mehdikhoudalicontact@gmail.com";
const contactUrl = `mailto:${email}?subject=App%20project`;

const apps = [
  {
    name: "Wumbles",
    slug: "wumbles",
    icon: "/apps/wumbles/icon.png",
    url: "https://apps.apple.com/us/app/wumbles-deep-questions/id6832095577",
    summary: "Conversation cards for couples, friends and family. Pick a pack, take turns, and find out things you never thought to ask.",
    fact: "6 days from first commit to the App Store",
    screenshots: ["01-closer", "02-packs", "03-reveal", "04-everyone", "05-streak"],
  },
  {
    name: "Wuddle",
    slug: "wuddle",
    icon: "/apps/wuddle/icon.png",
    url: "https://apps.apple.com/us/app/wuddle-never-go-to-bed-angry/id6839353698",
    summary: "Helps couples make up after a fight. Pip the hedgehog helps you find the words, and your partner reads them when they're ready.",
    fact: "7 days from first commit to the App Store, in 5 languages",
    screenshots: ["01", "02", "03", "04", "05", "06", "07", "08"],
  },
  {
    name: "Wandwick",
    slug: "wandwick",
    icon: "/apps/wandwick/icon.png",
    url: "https://apps.apple.com/us/app/wandwick-stories-daily/id6829309820",
    summary: "Short, true stories from history, science and culture, picked around what you love.",
    fact: "Translated into 60+ languages",
    screenshots: ["01-scroll-less", "02-true-stories", "03-your-feed", "04-your-taste", "05-keep-the-best", "06-daily-fact"],
  },
];

const heroShots = ["/apps/wumbles/01-closer.jpg", "/apps/wuddle/01.jpg", "/apps/wandwick/01-scroll-less.jpg"];

const steps = [
  { title: "You tell me the idea", text: "A few lines are enough. I come back with what the first version should do, and what can wait." },
  { title: "I design and build it", text: "You get test builds on your own iPhone through TestFlight while the app takes shape." },
  { title: "I launch it", text: "Store screenshots, listing, subscriptions and analytics, then I take it through App Store review." },
];

const scope = [
  { title: "Design", text: "Screens, app icon and App Store screenshots." },
  { title: "The app itself", text: "SwiftUI or React Native, whichever fits the idea." },
  { title: "Subscriptions", text: "Onboarding and a paywall, so the app can earn from day one." },
  { title: "Analytics", text: "See who signs up, who stays and who pays." },
  { title: "Launch", text: "Store listing, translations and App Store review." },
];

export default function MobileAppsPage() {
  return (
    <main className="detail-page apps-page">
      <header className="apps-hero">
        <div className="apps-proof">
          <span className="apps-proof-icons" aria-hidden="true">
            {apps.map((app) => (
              <Image src={app.icon} alt="" width={40} height={40} key={app.slug} />
            ))}
          </span>
          <span>3 apps live on the App Store</span>
        </div>
        <h1>I design, build and launch iPhone apps.</h1>
        <p className="detail-summary">Three of mine are live on the App Store, each designed, built and launched by me alone. Got an idea? I&apos;ll take it from first sketch to release.</p>
        <div className="apps-actions">
          <a className="raised-button" href={contactUrl}>
            <EnvelopeClosedIcon aria-hidden="true" />
            <span>Tell me about your app</span>
          </a>
          <a className="quiet-link" href="#apps">
            See my apps <ArrowDownIcon aria-hidden="true" />
          </a>
        </div>
        <div className="apps-hero-shots" aria-hidden="true">
          {heroShots.map((shot) => (
            <Image src={shot} alt="" width={660} height={1434} sizes="(max-width: 600px) 30vw, 230px" priority key={shot} />
          ))}
        </div>
      </header>

      <div id="apps" className="apps-list">
        {apps.map((app) => (
          <section className="app-card" id={app.slug} aria-labelledby={`${app.slug}-title`} key={app.slug}>
            <div className="app-heading">
              <Image className="app-icon" src={app.icon} alt="" width={64} height={64} />
              <div>
                <h2 id={`${app.slug}-title`}>{app.name}</h2>
                <p className="eyebrow">Live on the App Store</p>
              </div>
            </div>
            <p className="app-summary">{app.summary}</p>
            <p className="app-fact">{app.fact}</p>
            <AppScreens name={app.name} slug={app.slug} screenshots={app.screenshots}>
              <a className="store-link" href={app.url} target="_blank" rel="noopener noreferrer">
                View on the App Store <ArrowTopRightIcon aria-hidden="true" />
              </a>
            </AppScreens>
          </section>
        ))}
      </div>

      <section className="detail-section" aria-labelledby="steps-title">
        <h2 id="steps-title">How it works</h2>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="step-number">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="detail-section" aria-labelledby="scope-title">
        <h2 id="scope-title">What you get</h2>
        <ul className="plain-list">
          {scope.map((item) => (
            <li key={item.title}>
              <strong>{item.title}.</strong> {item.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="apps-contact" aria-labelledby="contact-title">
        <Image className="apps-contact-photo" src="/mehdi-apps.jpg" alt="Mehdi Khoudali" width={900} height={1125} sizes="(max-width: 600px) 100vw, 300px" />
        <div className="apps-contact-body">
          <p className="eyebrow">Who you&apos;ll work with</p>
          <h2 id="contact-title">Have an app in mind?</h2>
          <p>I&apos;m Mehdi, a software engineer in Casablanca. Before these apps I spent years building web products. One of them, FeedbackLoop, grew to 700 users and was acquired.</p>
          <p>Send me a few lines about your idea, no deck needed. You&apos;ll deal with me from the first email to launch day.</p>
          <div className="apps-actions">
            <a className="raised-button" href={contactUrl}>
              <EnvelopeClosedIcon aria-hidden="true" />
              <span>Tell me about your app</span>
            </a>
            <CopyEmail email={email} />
          </div>
        </div>
      </section>
    </main>
  );
}
