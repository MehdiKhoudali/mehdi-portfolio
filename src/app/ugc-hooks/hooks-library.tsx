"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { CheckIcon, CopyIcon, Cross2Icon, ExternalLinkIcon, MagnifyingGlassIcon, PlayIcon } from "@radix-ui/react-icons";
import styles from "./hooks.module.css";

export type Hook = { id: string; hook: string; app: string; handle: string; category: string; format: string; angle: string; views: number; likes: number; posted: string; score: number };
export type App = { handle: string; app: string; category: string; followers: number };

const PAGE = 36;
const views = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : `${n}`).replace(".0", "");

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 1600);
    return () => clearTimeout(timer);
  }, [copied]);
  return { copied, copy: (hook: Hook) => navigator.clipboard.writeText(hook.hook).then(() => setCopied(hook.id)) };
}

export default function HooksLibrary({ hooks, apps }: { hooks: Hook[]; apps: App[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [format, setFormat] = useState("All");
  const [app, setApp] = useState("All");
  const [sort, setSort] = useState<"best" | "views" | "new">("best");
  const [paging, setPaging] = useState({ key: "", limit: PAGE });
  const [open, setOpen] = useState<Hook | null>(null);
  const { copied, copy } = useCopy();

  const categories = useMemo(() => ["All", ...Array.from(new Set(apps.map((a) => a.category))).sort()], [apps]);
  const formats = useMemo(() => ["All", ...Array.from(new Set(hooks.map((h) => h.format))).sort()], [hooks]);
  const appNames = useMemo(() => ["All", ...Array.from(new Set(apps.map((a) => a.app))).sort()], [apps]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hooks
      .filter((h) => (category === "All" || h.category === category) && (format === "All" || h.format === format) && (app === "All" || h.app === app))
      .filter((h) => !q || `${h.hook} ${h.app} ${h.handle} ${h.angle}`.toLowerCase().includes(q))
      .sort((a, b) => (sort === "best" ? b.score - a.score || b.views - a.views : sort === "views" ? b.views - a.views : b.posted.localeCompare(a.posted)));
  }, [hooks, query, category, format, app, sort]);

  const filterKey = [query, category, format, app, sort].join("|");
  const limit = paging.key === filterKey ? paging.limit : PAGE;

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", close); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <section className={styles.library} aria-label="Hook library">
      <div className={styles.controls}>
        <label className={styles.search}>
          <MagnifyingGlassIcon aria-hidden="true" />
          <span className="sr-only">Search hooks</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search hooks, apps or angles" />
        </label>
        <div className={styles.chips} role="group" aria-label="Category">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} className={styles.chip} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <div className={styles.selects}>
          <select aria-label="App" value={app} onChange={(e) => setApp(e.target.value)}>
            {appNames.map((a) => <option key={a} value={a}>{a === "All" ? "All apps" : a}</option>)}
          </select>
          <select aria-label="Format" value={format} onChange={(e) => setFormat(e.target.value)}>
            {formats.map((f) => <option key={f} value={f}>{f === "All" ? "All formats" : f}</option>)}
          </select>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as "best" | "views" | "new")}>
            <option value="best">Best hooks</option>
            <option value="views">Most viewed</option>
            <option value="new">Newest</option>
          </select>
          <p className={styles.count} aria-live="polite">{results.length.toLocaleString("en-US")} hooks</p>
        </div>
      </div>

      <ul className={styles.grid}>
        {results.slice(0, limit).map((h) => (
          <li key={h.id} className={styles.card}>
            <button type="button" className={styles.cover} onClick={() => setOpen(h)} aria-label={`Watch: ${h.hook}`}>
              <Image src={`/ugc-hooks/covers/${h.id}.jpg`} alt="" width={360} height={640} sizes="(max-width: 600px) 45vw, 240px" />
              <span className={styles.views}><PlayIcon aria-hidden="true" />{views(h.views)}</span>
            </button>
            <p className={styles.hook}>{h.hook}</p>
            <div className={styles.meta}>
              <Image src={`/ugc-hooks/avatars/${h.handle}.jpg`} alt="" width={22} height={22} />
              <span>{h.app}</span>
              <button type="button" className={styles.copy} onClick={() => copy(h)} aria-label={`Copy hook: ${h.hook}`}>
                {copied === h.id ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className={styles.empty}>No hooks match that search.</p>}
      {results.length > limit && (
        <button type="button" className={`raised-button ${styles.more}`} onClick={() => setPaging({ key: filterKey, limit: limit + PAGE * 2 })}>Show more hooks</button>
      )}

      {open && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={open.hook} onClick={() => setOpen(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <a className={styles.player} href={`https://www.tiktok.com/@${open.handle}/video/${open.id}`} target="_blank" rel="noopener noreferrer">
              <Image src={`/ugc-hooks/covers/${open.id}.jpg`} alt="" width={360} height={640} sizes="330px" />
              <span className={styles.watch}><PlayIcon aria-hidden="true" />Watch on TikTok</span>
            </a>
            <div className={styles.details}>
              <button type="button" className={styles.close} onClick={() => setOpen(null)} aria-label="Close"><Cross2Icon aria-hidden="true" /></button>
              <span className="eyebrow">Hook</span>
              <p className={styles.modalHook}>{open.hook}</p>
              <dl className={styles.facts}>
                <div><dt>App</dt><dd>{open.app}</dd></div>
                <div><dt>Views</dt><dd>{views(open.views)}</dd></div>
                <div><dt>Format</dt><dd>{open.format}</dd></div>
                <div><dt>Angle</dt><dd>{open.angle}</dd></div>
              </dl>
              <div className={styles.modalActions}>
                <button type="button" className="raised-button" onClick={() => copy(open)}>
                  {copied === open.id ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
                  <span>{copied === open.id ? "Copied" : "Copy hook"}</span>
                </button>
                <a className="quiet-link" href={`https://www.tiktok.com/@${open.handle}`} target="_blank" rel="noopener noreferrer">More from @{open.handle} <ExternalLinkIcon aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
