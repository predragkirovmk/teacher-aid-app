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
    root.classList.add("rise-ready");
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
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("rise-ready");
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
