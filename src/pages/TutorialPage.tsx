import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface Section { id: string; title: string; intro: string; note: string; steps: string[]; to?: string; link?: string; }

const css = `
.guide{display:grid;grid-template-columns:230px minmax(0,1fr) 200px;gap:2rem;max-width:1280px;margin:0 auto;padding:2rem 1.5rem;align-items:start}
.guide .toc,.guide aside{position:sticky;top:6rem}
.guide a.item{display:block;padding:.45rem .7rem;border-radius:8px}
.guide a.on{background:rgba(245,180,40,.18);font-weight:600}
.guide small{display:block;margin:1rem .7rem .3rem;text-transform:uppercase;font-weight:700;opacity:.6}
.guide .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem;margin:1.5rem 0}
.guide .card,.guide section{border:1px solid rgba(128,128,128,.25);border-radius:16px;padding:1.5rem;margin-bottom:1.5rem;scroll-margin-top:6rem}
.guide .note{background:rgba(245,180,40,.12);border-radius:10px;padding:.8rem 1rem}
.guide li{margin:.6rem 0}
.guide .toc small,.guide aside small{opacity:1;font-weight:800;letter-spacing:.04em}
.guide section h2{font-size:1.75rem;margin:0 0 .5rem}
.guide img{width:100%;height:auto;border-radius:10px;border:1px solid rgba(128,128,128,.25)}
@media(max-width:900px){.guide{grid-template-columns:1fr}.guide .toc,.guide aside{display:none}.guide .cards{grid-template-columns:1fr}}
`;

const bold = (text: string) =>
  text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export function TutorialPage() {
  const { t } = useTranslation();
  const sections = t('tutorial.sections', { returnObjects: true }) as Section[];
  const groups = t('tutorial.groups', { returnObjects: true }) as string[];
  const cards = t('tutorial.cards', { returnObjects: true }) as string[];
  const [active, setActive] = useState('setup');
  useEffect(() => {
    const onScroll = () => {
      const all = Array.from(document.querySelectorAll('.guide section'));
      const passed = all.filter((el) => el.getBoundingClientRect().top <= 160);
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 5;
      const current = atEnd ? all[all.length - 1] : passed[passed.length - 1] ?? all[0];
      if (current) setActive(current.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const item = (s: Section) => (
    <a key={s.id} href={`#${s.id}`} className={`item ${active === s.id ? 'on' : ''}`} onClick={() => setActive(s.id)}>{s.title}</a>
  );

  return (
    <div className="document-page">
      <style>{css}</style>
      <div className="guide">
        <div className="toc">{groups.map((g, i) => <div key={g}><small>{g}</small>{sections.slice(i * 2, i * 2 + 2).map(item)}</div>)}</div>
        <article>
          <span className="note">{t('tutorial.badge')}</span>
          <h1 className="doc-page-title">{t('tutorial.title')}</h1>
          <p className="doc-page-subtitle">{t('tutorial.lead')}</p>
          <div className="cards">{cards.map((c, i) => <div className="card" key={c}><small>{i + 1}</small><strong>{c}</strong></div>)}</div>
          {sections.map((s) => (
            <section id={s.id} key={s.id}>
              <h2>{s.title}</h2>
              <p>{s.intro}</p>
              {s.steps.length > 0 && <ol>{s.steps.map((step) => <li key={step}>{bold(step)}</li>)}</ol>}
              <p className="note">{bold(s.note)}</p>
              <figure>
                <img src={`/assets/screenshots/guide/${s.id}.png`} alt={s.title} loading="lazy"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              </figure>
              {s.to && <p><Link to={s.to}>{s.link} →</Link></p>}
            </section>
          ))}
        </article>
        <aside><small>{t('tutorial.onThisPage')}</small>{sections.map(item)}</aside>
      </div>
    </div>
  );
}
