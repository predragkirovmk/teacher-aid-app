import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { chrome, pageOrder, pagePaths, pages, type PageKey } from "@/content/site-v2/pages";
import type { SiteV2Dict } from "@/content/site-v2/types";

const FAMILY: PageKey[][] = [
  ["alternative", "mentimeter", "wayground", "forms"],
  ["tools", "quiz", "attendance", "ai"],
];

/** Three other reading pages: the current page's family first, then the questions, the film and the Kahoot comparison. */
export function ReadNext({ lang, current }: { lang: SiteV2Dict["lang"]; current: PageKey }) {
  const own = FAMILY.find((f) => f.includes(current)) ?? [];
  const keys = [...pageOrder.filter((k) => own.includes(k)), "faq", "video", "alternative"].filter(
    (k, i, a) => k !== current && a.indexOf(k) === i,
  ) as PageKey[];

  return (
    <section className="readnext" aria-labelledby="readnext-title">
      <div className="wrap">
        <h2 className="display display--ink readnext__title" id="readnext-title">
          {chrome[lang].article.readNext}
        </h2>
        <ul className="readnext__list">
          {keys.slice(0, 3).map((k) => {
            const p = pages[k][lang];
            return (
              <li key={k} data-rise>
                <a className="readnext__card" href={pagePaths[k][lang]}>
                  <span className="kicker">{p.kicker}</span>
                  <span className="readnext__name">{p.name}</span>
                  <span className="readnext__lead">{p.lead}</span>
                  <ArrowRightIcon className="readnext__arrow" size={24} weight="bold" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
