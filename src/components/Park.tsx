'use client';

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ParkScene } from './ParkScene';
import { AboutPanel, ContactPanel, ExperiencePanel, ProjectDetail, ProjectList, SocialPanel } from './Panels';
import { projects, site, tx, type Lang } from '@/content/site';
import { SECTIONS, UI_TEXT, type SectionId } from '@/content/ui';

// Screen positions (in the 1400×900 scene frame) for each ride
const SPOTS: Record<SectionId, { n: string; pin: [number, number]; focus: [number, number]; balloon: [number, number] }> = {
  about: { n: '01', pin: [640, 128], focus: [640, 280], balloon: [760, 200] },
  exp: { n: '02', pin: [940, 292], focus: [950, 420], balloon: [1080, 330] },
  proj: { n: '03', pin: [640, 392], focus: [640, 470], balloon: [520, 380] },
  soc: { n: '04', pin: [800, 418], focus: [800, 540], balloon: [900, 470] },
  contact: { n: '05', pin: [330, 402], focus: [330, 450], balloon: [220, 360] },
};
const pc = (v: [number, number]) => ({ left: `${(v[0] / 14).toFixed(2)}%`, top: `${(v[1] / 9).toFixed(2)}%` });
const CONFETTI_COLORS = ['#FF4F8B', '#FFC93C', '#2EC4B6', '#7B5CFF', '#FF8A3D'];
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  background: CONFETTI_COLORS[i % 5],
  animationDelay: `${(-(i * 0.29) % 3.2).toFixed(2)}s`,
  animationDuration: `${(2.6 + (i % 4) * 0.4).toFixed(1)}s`,
}));

export default function Park() {
  const [lang, setLang] = useState<Lang>('id');
  const [night, setNight] = useState(false);
  const [sel, setSel] = useState<SectionId | null>(null);
  const [proj, setProj] = useState<number | null>(null);
  const [visited, setVisited] = useState<Partial<Record<SectionId, boolean>>>({});
  const [zoom, setZoom] = useState(1);
  const [help, setHelp] = useState(false);

  const t = UI_TEXT[lang];

  // Restore saved preferences after mount. Reading localStorage during render would
  // make the server and client HTML differ, so this one-time sync has to run in an effect.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    const l = localStorage.getItem('lang');
    if (l === 'id' || l === 'en') setLang(l);
    else if (navigator.language && !navigator.language.toLowerCase().startsWith('id')) setLang('en');
    if (localStorage.getItem('night') === '1') setNight(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [lang]);
  useEffect(() => localStorage.setItem('night', night ? '1' : '0'), [night]);

  const go = useCallback((id: SectionId) => {
    setSel(id);
    setProj(null);
    setVisited((v) => ({ ...v, [id]: true }));
  }, []);
  const close = useCallback(() => { setSel(null); setProj(null); }, []);
  const reset = () => { close(); setZoom(1); };

  const inDetail = sel === 'proj' && proj != null;
  const idx = sel ? SECTIONS.indexOf(sel) : 0;
  const prevId = SECTIONS[(idx + 4) % 5];
  const nextId = SECTIONS[(idx + 1) % 5];
  const nP = projects.length;
  const prev = useCallback(() => (inDetail ? setProj(((proj as number) + nP - 1) % nP) : go(prevId)), [inDetail, proj, nP, go, prevId]);
  const next = useCallback(() => (inDetail ? setProj(((proj as number) + 1) % nP) : go(nextId)), [inDetail, proj, nP, go, nextId]);

  // Keyboard: ← / → to move, Esc to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') { if (inDetail) setProj(null); else close(); }
      if (!sel) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sel, inDetail, next, prev, close]);

  const count = SECTIONS.filter((s) => visited[s]).length;
  const all = count === 5;
  const balloon = pc(sel ? SPOTS[sel].balloon : [1220, 150]);
  const focus = sel ? pc(SPOTS[sel].focus) : { left: '50%', top: '50%' };
  const camStyle = { '--s': (zoom * (sel ? 1.7 : 1)).toFixed(2), '--px': focus.left, '--py': focus.top } as CSSProperties;
  const cur = sel ? t.sections[sel] : null;
  const label = (id: SectionId) => t.sections[id].label;
  const projectWord = lang === 'en' ? 'Project' : 'Proyek';
  const prevLabel = inDetail ? `${projectWord} ${((proj as number) + nP - 1) % nP + 1}` : label(prevId);
  const nextLabel = inDetail ? `${projectWord} ${((proj as number) + 1) % nP + 1}` : label(nextId);

  const rootStyle = useMemo(() => ({ '--acc': site.accent } as CSSProperties), []);

  return (
    <main className={`root${night ? ' is-night' : ''}`} style={rootStyle}>
      {/* Clouds */}
      <div className="clouds" aria-hidden="true">
        <div className="cl cl-1" />
        <div className="cl cl-2" />
        <div className="cl cl-3" />
      </div>

      {/* World */}
      <div className="world">
        <div className={`cam${sel ? '' : ' free'}`} style={camStyle}>
          <ParkScene night={night} accent={site.accent} gateText={t.gate(site.shortName.toUpperCase())} />

          {SECTIONS.map((id, i) => (
            <button
              key={id}
              className="pin"
              onClick={() => go(id)}
              aria-label={`${t.goTo} ${t.sections[id].label}`}
              style={pc(SPOTS[id].pin)}
            >
              <span className="pinb" style={{ animationDelay: `${-i * 0.6}s` }}>
                <span className="ticket" style={{ outlineColor: sel === id ? 'var(--acc)' : 'transparent' }}>
                  <span className="ticket-n">{SPOTS[id].n}</span>
                  <span className="ticket-ride">{t.sections[id].ride}</span>
                </span>
                <span className="pin-stick" />
                <span className="pin-dot">
                  <span className="pin-dot-in" />
                  {!visited[id] && <span className="ring" />}
                </span>
              </span>
            </button>
          ))}

          {/* Visitor hot-air balloon */}
          <div className="hab" aria-hidden="true" style={balloon}>
            <svg viewBox="0 0 64 90" width="64" height="90">
              <path d="M32 4 C 12 4 4 22 8 36 C 11 48 22 56 26 64 L38 64 C42 56 53 48 56 36 C60 22 52 4 32 4 Z" fill="var(--acc)" />
              <path d="M32 4 C 24 10 22 40 28 64 L36 64 C42 40 40 10 32 4 Z" fill="#FFC93C" />
              <path d="M8 30 Q32 40 56 30" stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.8} />
              <path d="M27 64 L25 74 M37 64 L39 74" stroke="#2A1B3D" strokeWidth={1.5} />
              <rect x={23} y={74} width={18} height={12} rx={3} fill="#B5764B" stroke="#2A1B3D" strokeWidth={1.5} />
            </svg>
          </div>
        </div>
      </div>

      {/* Top bar */}
      <header className="topbar">
        <button className="glass up brand" onClick={reset}>
          <span className="brand-mark">{site.initials}</span>
          <span className="brand-name">{site.name}</span>
          <span className="brand-role hide-sm">{tx(site.role, lang)}</span>
        </button>
        <nav className="glass up nav" style={{ animationDelay: '.15s' }}>
          {SECTIONS.map((id) => (
            <button key={id} className={`nb nav-item hide-sm${sel === id ? ' active' : ''}`} onClick={() => go(id)}>
              {label(id)}
            </button>
          ))}
          <button className="nb lang" onClick={() => setLang(lang === 'en' ? 'id' : 'en')} aria-label={t.langAria}>
            <span className={lang === 'id' ? 'on' : ''}>ID</span>
            <span className="sep">/</span>
            <span className={lang === 'en' ? 'on' : ''}>EN</span>
          </button>
          <button className="nb icon-btn" onClick={() => setNight(!night)} aria-label={t.nightAria}>
            {night ? (
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
            )}
          </button>
        </nav>
      </header>

      {/* Intro */}
      {!sel && (
        <section className="glass up intro" style={{ animationDelay: '.6s' }}>
          <p className="kicker">{t.introKicker}</p>
          <h1 className="h1">{t.hello(site.shortName)}</h1>
          <p className="intro-text">{t.intro(tx(site.role, lang))}</p>
          <div className="chips gap-10">
            <button className="btn btn-solid" onClick={() => go('about')}>{t.startTour}</button>
            <button className="btn btn-white" onClick={() => go('proj')}>{t.seeProjects}</button>
          </div>
        </section>
      )}

      {/* Panel */}
      {sel && cur && (
        <aside className={`glass panel${inDetail ? ' wide' : ''}`} key={sel}>
          <div className="panel-head">
            <p className="kicker m0">{t.ride} {SPOTS[sel].n} · {cur.rideUp}</p>
            <button className="nb close" onClick={close} aria-label={t.closePanel}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          {sel === 'about' && <AboutPanel lang={lang} t={t} />}
          {sel === 'exp' && <ExperiencePanel lang={lang} t={t} />}
          {sel === 'proj' && proj == null && <ProjectList lang={lang} t={t} onOpen={setProj} />}
          {inDetail && <ProjectDetail lang={lang} t={t} index={proj as number} onBack={() => setProj(null)} />}
          {sel === 'soc' && <SocialPanel lang={lang} t={t} />}
          {sel === 'contact' && <ContactPanel lang={lang} t={t} />}
          <div className="panel-foot">
            <button className="nb foot-btn" onClick={prev}>← {prevLabel}</button>
            <button className="nb foot-btn" onClick={next}>{nextLabel} →</button>
          </div>
        </aside>
      )}

      {/* Help */}
      {help && (
        <div className="glass up help">
          <p className="help-title">{t.howTo}</p>
          <p className="help-row"><span>{t.howClick}</span><b>{t.howClickDo}</b></p>
          <p className="help-row"><span>{t.howZoom}</span><b>Zoom</b></p>
          <p className="help-row"><span>{t.howNight}</span><b>{t.howNightDo}</b></p>
          <p className="help-row"><span>{t.howKeys}</span><b>{t.howKeysDo}</b></p>
          <p className="help-goal">{t.howGoal}</p>
        </div>
      )}

      {/* Tickets counter */}
      <div className="bottom-left">
        <button className="glass btn round-50" onClick={() => setHelp(!help)} aria-label={t.howTo} aria-expanded={help}>?</button>
        <div className="glass tickets">
          <span className="mono-label m0">{t.tickets}</span>
          <span className="stamps">
            {SECTIONS.map((id) => <span key={id} className={`stamp${visited[id] ? ' on' : ''}`} />)}
          </span>
          <span className="count">{count}/5</span>
          {all && <span className="all-done hide-sm">{t.allDone}</span>}
        </div>
      </div>

      {/* Zoom */}
      <div className="glass zoom hide-sm">
        <button className="nb icon-btn lg" onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.2).toFixed(1)))} aria-label={t.zoomIn}>+</button>
        <button className="nb icon-btn lg" onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.2).toFixed(1)))} aria-label={t.zoomOut}>−</button>
        <button className="nb icon-btn lg" onClick={reset} aria-label={t.resetView}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
        </button>
      </div>

      {/* Confetti */}
      {all && (
        <div className="confetti" aria-hidden="true">
          {CONFETTI.map((c, i) => <span key={i} className="conf" style={c} />)}
        </div>
      )}
    </main>
  );
}
