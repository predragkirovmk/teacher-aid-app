import { ArrowRightIcon, ArrowUpRightIcon, CheckCircleIcon, DownloadSimpleIcon, MinusCircleIcon } from "@phosphor-icons/react/ssr";
import type { ArticleDict, Section } from "@/content/site-v2/pages";
import { cellStatus } from "./cell-status";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One section of a reading page, every word server-rendered: its h2, then whichever blocks it has
 * (paragraphs, a list or steps, questions with answers, a comparison table, files to open). `index` is the
 * section's place on the page, from 1. Styles: app/site-v2-blocks.css.
 */
export function ArticleSection({ s, index }: { s: Section; index: number; page: ArticleDict }) {
  const ta = s.table?.cols.indexOf("TeacherAid") ?? -1;
  const List = s.ordered ? "ol" : "ul";
  return (
    <section id={s.id} className="article__section" aria-labelledby={`${s.id}-title`} data-index={index}>
      <div className="ab-head">
        <span className="ab-index" aria-hidden="true">
          {pad(index)}
        </span>
        <h2 id={`${s.id}-title`}>{s.title}</h2>
      </div>
      {s.paras?.map((p) => (
        <p key={p} className="ab-p">
          {p}
        </p>
      ))}
      {s.list && (
        <List className={s.ordered ? "ab-steps" : "ab-list"} data-rise>
          {s.list.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </List>
      )}
      {s.items && (
        <div className="ab-qa" data-rise>
          {s.items.map((qa) => (
            <div key={qa.q} className="ab-card">
              <h3>{qa.q}</h3>
              {qa.a.map((p) => (
                <p key={p} className="ab-p">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
      {s.table && (
        <div className="ab-table">
          <div className="ab-table__scroll" role="region" aria-label={s.table.caption} tabIndex={0} data-rise>
            <table>
              <caption>{s.table.caption}</caption>
              <thead>
                <tr>
                  <td />
                  {s.table.cols.map((col, i) => (
                    <th key={col} scope="col" className={i === ta ? "is-ta" : undefined}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((r, ri) => (
                  <tr key={r.label} style={{ "--r": ri } as React.CSSProperties}>
                    <th scope="row">{r.label}</th>
                    {r.cells.map((cell, i) => {
                      const st = cellStatus(cell);
                      return (
                        <td key={i} className={i === ta ? "is-ta" : undefined}>
                          <span className="ab-cell">
                            {st === "yes" && <CheckCircleIcon className="ab-ico ab-ico--yes" weight="fill" size={20} aria-hidden="true" />}
                            {st === "no" && <MinusCircleIcon className="ab-ico ab-ico--no" size={20} aria-hidden="true" />}
                            <span>{cell}</span>
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ab-note">{s.table.note}</p>
        </div>
      )}
      {s.links && (
        <ul className="ab-links" data-rise>
          {s.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} download={l.download || undefined}>
                <span className="ab-links__text">
                  <strong>{l.label}</strong>
                  {l.note && <span>{l.note}</span>}
                </span>
                {l.download ? (
                  <DownloadSimpleIcon className="ab-links__ico" size={22} aria-hidden="true" />
                ) : (
                  <ArrowRightIcon className="ab-links__ico" size={22} aria-hidden="true" />
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** The page's sources, numbered, each opening in a new tab. */
export function ArticleSources({ title, sources }: { title: string; sources: NonNullable<ArticleDict["sources"]> }) {
  return (
    <section className="article__section article__sources" aria-labelledby="sources-title">
      <h2 id="sources-title">{title}</h2>
      <ol>
        {sources.map((src) => (
          <li key={src.href}>
            <a href={src.href} rel="noopener" target="_blank">
              <span>{src.label}</span>
              <ArrowUpRightIcon size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
