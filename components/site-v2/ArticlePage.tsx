import { GuideVideo } from "@/components/GuideVideo";
import { chrome, homePaths, pagePaths, pageUpdated, type ArticleDict } from "@/content/site-v2/pages";
import { GUIDE_VIDEO } from "@/lib/guide-video";
import type { SiteV2Dict } from "@/content/site-v2/types";
import { ArticleHero } from "./article/ArticleHero";
import { ArticleMotion } from "./article/ArticleMotion";
import { ArticleSection, ArticleSources } from "./article/Blocks";
import { ReadNext } from "./article/ReadNext";
import { Toc } from "./article/Toc";
import { SiteFooter } from "./Footer";
import { JsonLd } from "./JsonLd";
import { Nav } from "./Nav";

/**
 * A reading page (FAQ, comparison, about): the home page's bar and footer around plain, server-
 * rendered text, a hero with a real capture, a contents rail and read-next cards. Every word is in the HTML. Question headings and short
 * self-contained answers, because a teacher, a search engine and an answer engine all read one
 * answer at a time.
 */
export function ArticlePage({ t, page }: { t: SiteV2Dict; page: ArticleDict }) {
  const c = chrome[t.lang];
  const home = homePaths[t.lang];
  const path = pagePaths[page.key][t.lang];
  const other = t.lang === "mk" ? "en" : "mk";
  const updated = pageUpdated[page.key];
  const mailto = `mailto:${c.book.email}`;

  return (
    <>
      <JsonLd
        lang={t.lang}
        path={path}
        name={page.meta.title}
        description={page.meta.description}
        updated={updated}
        type={page.key === "about" ? "AboutPage" : "WebPage"}
        video={
          page.video && {
            name: c.video.title,
            description: c.video.description,
            thumbnail: GUIDE_VIDEO.poster,
            content: GUIDE_VIDEO.src,
            uploaded: GUIDE_VIDEO.uploaded,
            duration: GUIDE_VIDEO.duration,
          }
        }
        crumbs={[
          { name: c.homeName, path: home },
          { name: page.name, path },
        ]}
      />
      <Nav t={t.nav} ctaHref="#book" home={home} switchHref={pagePaths[page.key][other]} />

      <main id="main" tabIndex={-1} className="article">
        <ArticleMotion />
        <ArticleHero t={t} page={page} />

        {page.answer && (
          <section className="wrap answercard-wrap" aria-label={c.article.answer}>
            <div className="answercard" data-rise>
              <div className="answercard__text">
                <p className="note note--ink answercard__label">{c.article.answer}</p>
                <p className="answercard__answer">{page.answer}</p>
              </div>
              {page.facts && (
                <ul className="answercard__facts" aria-label={c.article.facts}>
                  {page.facts.map((f) => (
                    <li key={f.value + f.label}>
                      <b>{f.value}</b>
                      <span>{f.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        {page.video && (
          <div className="wrap article__video">
            <GuideVideo lang={t.lang} title={c.video.title} chaptersLabel={c.video.chapters} />
          </div>
        )}

        <div className="wrap abody">
          <Toc
            label={c.article.contents}
            items={page.sections.map((s) => ({ id: s.id, title: s.title }))}
            sources={page.sources && { id: "sources-title", title: c.sourcesTitle }}
          />
          <div className="abody__col">
            {page.sections.map((s, i) => (
              <ArticleSection key={s.id} s={s} index={i + 1} page={page} />
            ))}

            {page.sources && <ArticleSources title={c.sourcesTitle} sources={page.sources} />}
          </div>
        </div>

        <ReadNext lang={t.lang} current={page.key} />

        <section className="scene book" id="book" data-theme="yellow" aria-labelledby="book-title" tabIndex={-1}>
          <div className="wrap book__grid">
            <h2 className="mega book__title" id="book-title">
              {c.book.title}
            </h2>
            <div className="book__copy">
              <p className="lead">{c.book.body}</p>
              <div className="actions">
                <a className="btn btn--primary" href={mailto}>
                  {c.book.cta}
                </a>
                <a className="chev" href={mailto}>
                  {c.book.email}
                </a>
              </div>
              <p className="note note--ink">{c.book.pilot}</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter t={t} current={page.key} />
    </>
  );
}
