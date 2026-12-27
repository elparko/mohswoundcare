import { createContext, useContext, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import SOURCES from '../content/sources';
import { LAST_REVIEWED, SITE_URL } from '../content/site';
import { CheckIcon, ClipboardIcon, PrinterIcon } from './Art';

const WOUND_GUIDES = [
  { to: '/stitches', label: 'Stitches' },
  { to: '/tape-strips', label: 'Tape strips' },
  { to: '/staples', label: 'Staples' },
  { to: '/skin-graft', label: 'Skin graft' },
  { to: '/open-wound', label: 'Left open to heal' },
];

const CiteContext = createContext(null);

export function Cite({ id }) {
  const order = useContext(CiteContext);
  if (!order) throw new Error('Cite used outside a page that lists sources');
  const ids = Array.isArray(id) ? id : [id];
  return (
    <span className="cite">
      {ids.map((sourceId) => {
        if (!SOURCES[sourceId]) throw new Error(`Unknown source "${sourceId}"`);
        if (!order.includes(sourceId)) order.push(sourceId);
        const n = order.indexOf(sourceId) + 1;
        return (
          <a key={sourceId} href={`#src-${sourceId}`} aria-label={`Source ${n}`}>
            [{n}]
          </a>
        );
      })}
    </span>
  );
}

function SourceList({ ids }) {
  if (ids.length === 0) return null;
  return (
    <section className="sources" aria-labelledby="sources-heading">
      <h2 id="sources-heading">Medical sources for this page</h2>
      <ol>
        {ids.map((id) => {
          const source = SOURCES[id];
          return (
            <li key={id} id={`src-${id}`}>
              {source.cite}{' '}
              <a className="src-url" href={source.url} target="_blank" rel="noopener noreferrer">
                {source.url.replace(/^https?:\/\/(www\.)?/, '')}
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function Cited({ children }) {
  const order = [];
  return (
    <CiteContext.Provider value={order}>
      {children}
      <SourceList ids={order} />
    </CiteContext.Provider>
  );
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Mohs Wound Care` : 'Mohs Wound Care';
  }, [title]);
}

export default function Page({
  title,
  breadcrumb,
  lede,
  diagram,
  woundGuide = false,
  sections = [],
  prev,
  next,
  children,
}) {
  useTitle(title);
  const order = [];
  return (
    <CiteContext.Provider value={order}>
      <article className="article">
        <p className="print-only">
          Mohs Wound Care ({SITE_URL}) · Reviewed {LAST_REVIEWED} · Follow your surgeon's instructions if they differ.
        </p>

        <div className="print-surgeon-card" aria-hidden="true">
          <div className="field">
            <strong>Surgeon's office phone:</strong>
          </div>
          <div className="field">
            <strong>After-hours phone:</strong>
          </div>
          <div className="field">
            <strong>Follow-up / removal date:</strong>
          </div>
          <div className="field">
            <strong>Wound location:</strong>
          </div>
        </div>

        <nav className="breadcrumb no-print" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{breadcrumb || title}</span>
        </nav>

        {woundGuide && (
          <nav className="wound-switcher no-print" aria-label="Switch wound type">
            <span className="wound-switcher-label">Compare or switch wound type:</span>
            <div className="wound-switcher-links">
              {WOUND_GUIDES.map((g) => (
                <NavLink key={g.to} to={g.to} end>
                  {g.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}

        <header className="masthead">
          <div className="masthead-top">
            <div>
              <h1>{title}</h1>
              {lede && <p className="lede">{lede}</p>}
            </div>
            {diagram && <div className="masthead-diagram">{diagram}</div>}
          </div>
          <div className="page-meta">
            <span>Last reviewed {LAST_REVIEWED}</span>
            <button type="button" className="button" onClick={() => window.print()}>
              <PrinterIcon />
              Print this guide
            </button>
          </div>
        </header>

        {sections.length > 0 && (
          <nav className="toc no-print" aria-label="On this page">
            <span className="toc-label">Jump to a section:</span>
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {children}
        <SourceList ids={order} />

        {(prev || next) && (
          <nav className="pager" aria-label="More pages">
            {prev && (
              <Link to={prev.to}>
                <span className="dir">← Previous guide</span>
                <span className="label">{prev.label}</span>
              </Link>
            )}
            {next && (
              <Link to={next.to} className="next">
                <span className="dir">Next guide →</span>
                <span className="label">{next.label}</span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </CiteContext.Provider>
  );
}

export function Box({ kind = 'note', title, icon, children, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  let resolvedIcon = icon;
  if (!resolvedIcon && kind === 'summary') resolvedIcon = <ClipboardIcon />;
  if (!resolvedIcon && kind === 'normal') resolvedIcon = <CheckIcon />;

  return (
    <div className={`box ${kind}`}>
      {title && (
        <Heading className="box-title">
          {resolvedIcon}
          <span>{title}</span>
        </Heading>
      )}
      {children}
    </div>
  );
}
