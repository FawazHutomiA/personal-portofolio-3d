'use client';

import { useState, type FormEvent } from 'react';
import { about, education, experience, projects, site, socials, tx, type Lang, type Project } from '@/content/site';
import type { UI } from '@/content/ui';

type P = { lang: Lang; t: UI };

function Img({ src, alt, label, className, gradient }: { src?: string; alt: string; label: string; className: string; gradient?: [string, string] }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`${className} img-fill`} />;
  }
  return (
    <div className={`${className} img-ph`} style={gradient ? { background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`, color: '#fff' } : undefined}>
      {label}
    </div>
  );
}

export function AboutPanel({ lang, t }: P) {
  return (
    <div className="up stack-16">
      <div className="row-center">
        <Img src={site.photo} alt={site.name} label={site.initials} className="avatar" />
        <h2 className="h2">{t.aboutTitle}</h2>
      </div>
      {about.paragraphs.map((p, i) => (
        <p key={i} className="body">{tx(p, lang)}</p>
      ))}
      <div className="chips">
        {about.skills.map((s, i) => (
          <span key={i} className={`chip chip-${i % 4}`}>{s}</span>
        ))}
      </div>
      <p className="mono-label m0">{t.languages}: {about.languages.join(' · ')}</p>
      {site.cvUrl && (
        <a href={site.cvUrl} className="btn btn-ghost" download>
          {t.downloadCv}
        </a>
      )}
    </div>
  );
}

const EXP_COLORS = ['var(--acc)', '#2EC4B6', '#FFC93C', '#7B5CFF'];

export function ExperiencePanel({ lang, t }: P) {
  return (
    <div className="up stack-14">
      <h2 className="h2">{t.expTitle}</h2>
      <p className="lead">{t.expLead}</p>
      <svg viewBox="0 0 380 70" width="100%" height="70" aria-hidden="true">
        <path d="M4 62 C 50 62 60 40 100 40 S 150 58 190 30 S 270 50 300 14 S 360 10 376 8" fill="none" stroke="var(--acc)" strokeWidth={5} strokeLinecap="round" className="draw" />
        <circle cx={100} cy={40} r={7} fill="#FFC93C" stroke="#2A1B3D" strokeWidth={2} />
        <circle cx={190} cy={30} r={7} fill="#2EC4B6" stroke="#2A1B3D" strokeWidth={2} />
        <circle cx={300} cy={14} r={7} fill="var(--acc)" stroke="#2A1B3D" strokeWidth={2} />
      </svg>
      <div className="stack-12">
        {experience.map((e, i) => (
          <div key={i} className="exp-card" style={{ borderLeftColor: EXP_COLORS[i % EXP_COLORS.length], animationDelay: `${0.1 + i * 0.08}s` }}>
            <p className="mono-label">{tx(e.period, lang)}</p>
            <p className="exp-title">{e.position}</p>
            <p className="exp-company">{e.company} · {e.location}</p>
            {e.description && <p className="small">{tx(e.description, lang)}</p>}
            {e.highlights && (
              <ul className="exp-list">
                {e.highlights.map((h, j) => <li key={j}>{tx(h, lang)}</li>)}
              </ul>
            )}
          </div>
        ))}
        <div className="exp-card edu-card" style={{ animationDelay: `${0.1 + experience.length * 0.08}s` }}>
          <p className="mono-label">🎓 {t.education} · {tx(education.period, lang)}</p>
          <p className="exp-title">{education.school}</p>
          <p className="small">{tx(education.degree, lang)}</p>
        </div>
      </div>
    </div>
  );
}

export function ProjectList({ lang, t, onOpen }: P & { onOpen: (i: number) => void }) {
  return (
    <div className="up stack-14">
      <h2 className="h2">{t.projTitle}</h2>
      <p className="lead">{t.projLead}</p>
      <div className="grid-2">
        {projects.map((p, i) => (
          <button key={i} className="card" onClick={() => onOpen(i)} aria-label={t.viewDetailAria(i + 1)}>
            <Img src={p.image} alt={p.title} label={`${t.project} ${i + 1}`} className="card-img" gradient={p.gradient} />
            <p className="card-title">{p.title}</p>
            <p className="card-meta">{tx(p.category, lang)} · {p.year}</p>
            <span className="more">{t.viewDetail}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProjectDetail({ lang, t, index, onBack }: P & { index: number; onBack: () => void }) {
  const p: Project = projects[index];
  const n = index + 1;
  return (
    <div className="up stack-18" key={index}>
      <button className="nb pill-outline" onClick={onBack}>{t.allProjects}</button>
      <Img src={p.image} alt={p.title} label={t.mainImage(n)} className="hero-img" gradient={p.gradient} />
      <div>
        <p className="mono-label">{`${t.project.toUpperCase()} ${String(n).padStart(2, '0')} · ${tx(p.category, lang).toUpperCase()} · ${p.year}`}</p>
        <h2 className="h2 h2-lg">{p.title}</h2>
      </div>
      <p className="body">{tx(p.summary, lang)}</p>
      <div className="grid-3">
        <div className="info info-0"><p className="mono-label">{t.role}</p><p className="info-val">{tx(p.role, lang)}</p></div>
        <div className="info info-1"><p className="mono-label">{t.duration}</p><p className="info-val">{tx(p.duration, lang)}</p></div>
        <div className="info info-2"><p className="mono-label">{t.team}</p><p className="info-val">{tx(p.team, lang)}</p></div>
      </div>
      <div><h3 className="h3">{t.challenge}</h3><p className="body-sm">{tx(p.challenge, lang)}</p></div>
      <div><h3 className="h3">{t.solution}</h3><p className="body-sm">{tx(p.solution, lang)}</p></div>
      <div className="grid-2 gap-10">
        {[0, 1].map((g) => (
          <Img key={g} src={p.gallery?.[g]} alt={`${p.title} ${g + 1}`} label={t.supportImage} className="gal-img" />
        ))}
      </div>
      <div><h3 className="h3">{t.result}</h3><p className="body-sm">{tx(p.result, lang)}</p></div>
      <div className="chips">
        {p.tech.map((x, i) => <span key={i} className="chip chip-tech">{x}</span>)}
      </div>
      <div className="chips gap-10">
        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn btn-solid">{t.viewLive}</a>}
        {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">{t.sourceCode}</a>}
      </div>
    </div>
  );
}

export function SocialPanel({ t }: P) {
  return (
    <div className="up stack-0">
      <h2 className="h2 mb-6">{t.socTitle}</h2>
      <p className="lead mb-14">{t.socLead}</p>
      {socials.map((s, i) => (
        <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className={`soc-row${i < socials.length - 1 ? ' dashed' : ''}`}>
          <span className="soc-name">{s.name}</span>
          <span className="soc-handle">{s.handle} ↗</span>
        </a>
      ))}
    </div>
  );
}

export function ContactPanel({ t }: P) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `${msg}\n\n— ${name}${email ? ` (${email})` : ''}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(t.mailSubject(name))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="up stack-14" onSubmit={submit}>
      <h2 className="h2">{t.contactTitle}</h2>
      <p className="body-sm">
        {t.contactLead} <a href={`mailto:${site.email}`} className="strong-link">{site.email}</a>
      </p>
      <div className="ticket-form">
        <label className="field">{t.visitorName}<input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourName} /></label>
        <label className="field">{t.email}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailPh} /></label>
        <label className="field">{t.message}<textarea rows={4} required value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t.messagePh} /></label>
      </div>
      <button type="submit" className="btn btn-solid self-start">{t.send}</button>
    </form>
  );
}
