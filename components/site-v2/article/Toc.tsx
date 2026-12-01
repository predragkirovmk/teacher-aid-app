"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; title: string };

/**
 * The contents: a sticky rail from 1100px, a closed <details> below it. Every link is in the server
 * HTML; JS only marks the section being read and glides a marker to it.
 */
export function Toc({ label, items, sources }: { label: string; items: Item[]; sources?: Item }) {
  const [active, setActive] = useState<string>();
  const box = useRef<HTMLDetailsElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const all = sources ? [...items, sources] : items;

  // The rail is always open on desktop; the <details> only closes below 1100px.
  useEffect(() => {
    const mq = matchMedia("(min-width: 1100px)");
    const sync = () => box.current && (box.current.open = mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        }
        const first = all.find((i) => seen.has(i.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-18% 0px -66% 0px" },
    );
    for (const i of all) {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the items never change for a page
  }, []);

  useEffect(() => {
    const a = list.current?.querySelector<HTMLElement>('[aria-current="location"]');
    const m = mark.current;
    if (!a || !m) return;
    m.style.height = `${a.offsetHeight}px`;
    m.style.transform = `translateY(${a.offsetTop}px)`;
    m.dataset.on = "";
  }, [active]);

  return (
    <div className="toc-rail">
      <details className="toc" ref={box} data-rise>
        <summary>{label}</summary>
        <nav aria-label={label}>
          <span className="toc__mark" ref={mark} aria-hidden="true" />
          <ol ref={list}>
            {all.map((i, n) => (
              <li key={i.id}>
                <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}>
                  {i === sources ? null : (
                    <span className="toc__n" aria-hidden="true">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                  )}
                  {i.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    </div>
  );
}
