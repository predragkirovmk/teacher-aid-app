"use client";

import { useEffect } from "react";

/** Reveals every [data-rise] once as it enters the viewport; without JS or with reduced motion all of it is simply shown. */
export function ArticleMotion() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-rise]");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    // What is on screen at hydration stays as first painted: hiding it to fade it back in would blink.
    // All the reads come before the writes, so this costs one layout.
    const below = [...els].map((el) => el.getBoundingClientRect().top >= innerHeight);
    els.forEach((el, i) => (below[i] ? io.observe(el) : el.classList.add("is-in")));
    root.classList.add("rise-ready");
    return () => {
      io.disconnect();
      root.classList.remove("rise-ready");
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
