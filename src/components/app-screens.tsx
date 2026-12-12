"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@radix-ui/react-icons";

type AppScreensProps = {
  name: string;
  slug: string;
  screenshots: string[];
  children?: React.ReactNode;
};

export function AppScreens({ name, slug, screenshots, children }: AppScreensProps) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="app-gallery">
      <div className={`app-screens-wrap${edges.end ? "" : " fade-end"}${edges.start ? "" : " fade-start"}`}>
        <div className="app-screens" ref={track} tabIndex={0} aria-label={`${name} screenshots`}>
          {screenshots.map((shot, index) => (
            <Image src={`/apps/${slug}/${shot}.jpg`} alt={`${name} screenshot ${index + 1}`} width={660} height={1434} sizes="(max-width: 600px) 170px, 220px" key={shot} />
          ))}
        </div>
      </div>
      <div className="app-gallery-bar">
        {children}
        <div className="gallery-arrows">
          <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label={`Previous ${name} screenshots`}>
            <ArrowLeftIcon aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label={`Next ${name} screenshots`}>
            <ArrowRightIcon aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
