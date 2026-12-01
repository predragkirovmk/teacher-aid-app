import { chrome, homePaths, pageUpdated, type ArticleDict, type PageKey } from "@/content/site-v2/pages";
import type { SiteV2Dict } from "@/content/site-v2/types";
import { Laptop, Phone } from "../Devices";
import { PhoneShot, Shot } from "../Screens";

const dateFormat: Record<SiteV2Dict["lang"], Intl.DateTimeFormat> = {
  mk: new Intl.DateTimeFormat("mk-MK", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
};

type Alt = SiteV2Dict["screens"]["alt"];
type Device = { laptop: string; laptopLabel?: keyof Alt; phone?: string; phoneLabel?: keyof Alt };

// Varied per page so the family does not read as triplets; a capture with no fitting alt string stays unlabelled.
const DEVICES: Partial<Record<PageKey, Device>> = {
  alternative: { laptop: "t-today", laptopLabel: "console", phone: "s-question", phoneLabel: "phone" },
  mentimeter: { laptop: "t-end", laptopLabel: "end", phone: "s-answered" },
  wayground: { laptop: "t-lesson", laptopLabel: "prepare", phone: "s-verdict" },
  forms: { laptop: "t-library", laptopLabel: "results", phone: "s-standings" },
  tools: { laptop: "t-today", laptopLabel: "console", phone: "s-question", phoneLabel: "phone" },
  quiz: { laptop: "t-lesson", laptopLabel: "prepare" },
  ai: { laptop: "t-lesson", laptopLabel: "prepare" },
  attendance: { laptop: "t-today", laptopLabel: "console", phone: "s-scan", phoneLabel: "scan" },
  about: { laptop: "t-library", laptopLabel: "results" },
};

const SKY: PageKey[] = ["alternative", "mentimeter", "wayground", "forms"];

/** The head of a reading page: crumbs, kicker, h1, lead and the date, with a real capture beside them. */
export function ArticleHero({ t, page }: { t: SiteV2Dict; page: ArticleDict }) {
  const c = chrome[t.lang];
  const home = homePaths[t.lang];
  const updated = pageUpdated[page.key];
  const dev = DEVICES[page.key];
  const chips = page.key === "faq";
  const sky = SKY.includes(page.key);

  return (
    <header className="ahero" data-theme={sky ? "sky" : "paper"} data-sky={sky || undefined}>
      <div className="wrap ahero__grid">
        <div className="ahero__text">
          <nav aria-label={c.breadcrumbLabel} className="crumbs">
            <ol>
              <li>
                <a href={home}>{c.homeName}</a>
              </li>
              <li aria-current="page">{page.name}</li>
            </ol>
          </nav>
          <p className="kicker">{page.kicker}</p>
          <h1 className="display display--ink ahero__title">{page.title}</h1>
          <p className="lead ahero__lead">{page.lead}</p>
          <p className="note note--ink">
            {c.updated}: <time dateTime={updated}>{dateFormat[t.lang].format(new Date(updated))}</time>
          </p>
          {chips && (
            <ul className="ahero__chips">
              {page.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {dev && (
          <div className="ahero__media" data-rise>
            <Laptop label={dev.laptopLabel && t.screens.alt[dev.laptopLabel]} className="ahero__laptop">
              <Shot name={dev.laptop} lang={t.lang} sizes="(max-width: 1023px) 92vw, 700px" eager />
            </Laptop>
            {dev.phone && (
              <Phone label={dev.phoneLabel && t.screens.alt[dev.phoneLabel]} className="ahero__phone">
                <PhoneShot name={dev.phone} lang={t.lang} sizes="(max-width: 767px) 30vw, 180px" eager />
              </Phone>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
