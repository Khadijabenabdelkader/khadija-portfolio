import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, PlayCircle, X, ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons.jsx';
import { projects } from '../data/projects.js';
import { useTilt, hasFinePointer } from '../hooks/useMotion.js';

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

function hostOf(url) {
  try { return new URL(url).host; } catch { return url; }
}

/* ---------- Featured showcase (AI projects) ---------- */

function FeaturedPreview({ project }) {
  const ref = useTilt(7);
  return (
    <div className="featured-preview tilt" ref={ref}>
      <div className="browser-frame">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dots"><i /><i /><i /></span>
          <span className="browser-url">{hostOf(project.liveUrl)}</span>
        </div>
        <div className="browser-screen">
          <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" width="1200" height="750" />
        </div>
      </div>

      {/* Depth layer: real concepts from the project, not UI mock-ups. */}
      {project.criteria && (
        <div className="float-panel panel-criteria glass" aria-hidden="true">
          <span className="float-panel-title">Reliability criteria</span>
          {project.criteria.map((c, i) => <span key={c} className="criteria-row" style={{ '--i': i }}><i />{c}</span>)}
        </div>
      )}
      {project.tools && (
        <div className="float-panel panel-tools" aria-hidden="true">
          {project.tools.map(({ name, icon: Icon }, i) => (
            <span key={name} className="tool-chip glass" style={{ '--i': i }}><Icon size={14} />{name}</span>
          ))}
        </div>
      )}
      <span className="tilt-glare" aria-hidden="true" />
    </div>
  );
}

function FeaturedProject({ project, onOpen, reverse }) {
  const Icon = project.icon;
  return (
    <article className={`featured-card accent-${project.accent}${reverse ? ' reverse' : ''}`} data-reveal>
      <FeaturedPreview project={project} />
      <div className="featured-info">
        <div className="featured-meta">
          <span className="project-num">{project.number}</span>
          <span className="featured-category">{project.category}</span>
          <span className="ai-badge"><Sparkles size={12} /> {project.badge}</span>
        </div>
        <h3><Icon size={26} className="featured-icon" aria-hidden="true" /> {project.title}</h3>
        <span className="project-subtitle">{project.subtitle}</span>
        <p>{project.description}</p>
        <blockquote>{project.quote}</blockquote>
        <ul className="tag-list" aria-label="Technologies">
          {project.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="featured-actions">
          <a className="button button-dark button-shine" href={project.liveUrl} target="_blank" rel="noreferrer">
            Live demo <ExternalLink size={15} />
          </a>
          <a className="button button-ghost" href={project.repoUrl} target="_blank" rel="noreferrer">
            <GithubIcon size={16} /> GitHub repository
          </a>
          <button className="project-more" onClick={(e) => onOpen(project, e.currentTarget)}>
            View details <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------- Standard project cards ---------- */

function ProjectCard({ project, onOpen, index }) {
  const ref = useTilt(5);
  const videoRef = useRef(null);
  const [videoOn, setVideoOn] = useState(false);
  const Icon = project.icon;

  // Hover preview: the video is only loaded after the first hover (fine pointers only).
  const startPreview = () => {
    if (!project.videoUrl || !hasFinePointer()) return;
    setVideoOn(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };
  const stopPreview = () => {
    const v = videoRef.current;
    if (v) { v.pause(); }
  };

  return (
    <article className={`project-card tilt ${project.tone}`} ref={ref} data-reveal style={{ '--delay': `${(index % 2) * 110}ms` }}
      onPointerEnter={startPreview} onPointerLeave={stopPreview}>
      <div className="project-card-top">
        <span>{project.number} <span className="project-slash">/</span> {project.category}</span>
        <span className="project-icon"><Icon size={19} /></span>
      </div>
      <div className="project-media">
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
        {videoOn && (
          <video ref={videoRef} src={project.videoUrl} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
        )}
        {project.videoUrl && <span className="media-hint" aria-hidden="true"><PlayCircle size={13} /> Hover to preview</span>}
      </div>
      <div className="project-info">
        <span className="project-subtitle">{project.subtitle}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
        <button className="project-more" onClick={(e) => onOpen(project, e.currentTarget)}>View details <ArrowRight size={15} /></button>
        <div className="project-links">
          <a href={project.repoUrl} target="_blank" rel="noreferrer"><GithubIcon size={15} /> GitHub repository <ArrowUpRight size={13} /></a>
          {project.videoUrl && <a href={project.videoUrl} target="_blank" rel="noreferrer"><PlayCircle size={15} /> Watch demo <ArrowUpRight size={13} /></a>}
        </div>
      </div>
      <span className="tilt-glare" aria-hidden="true" />
    </article>
  );
}

/* ---------- Details dialog ---------- */

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        // Keep keyboard focus inside the dialog.
        const focusables = dialogRef.current.querySelectorAll('a[href], button');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  const Icon = project.icon;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal${project.featured ? ` accent-${project.accent}` : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={dialogRef}>
        <button className="modal-close" onClick={onClose} ref={closeRef} aria-label="Close details"><X size={20} /></button>
        <div className="modal-media"><img src={project.image} alt={project.imageAlt} /></div>
        <div className="modal-body">
          <span className="featured-category">{project.number} / {project.category}</span>
          <h3 id="modal-title"><Icon size={22} aria-hidden="true" /> {project.title}</h3>
          <span className="project-subtitle">{project.subtitle}</span>
          <p>{project.description}</p>

          {project.context && (
            <dl className="modal-context">
              {project.context.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          )}

          {project.tools && (
            <div className="modal-tools">
              {project.tools.map(({ name, icon: ToolIcon, text }) => (
                <div key={name} className="modal-tool"><span><ToolIcon size={17} /></span><div><strong>{name}</strong><p>{text}</p></div></div>
              ))}
            </div>
          )}

          <h4>Highlights</h4>
          <ul className="modal-list">{project.details.map((d) => <li key={d}>{d}</li>)}</ul>

          {project.criteria && (
            <>
              <h4>Scoring criteria</h4>
              <ul className="tag-list soft">{project.criteria.map((c) => <li key={c}>{c}</li>)}</ul>
            </>
          )}

          <h4>Technologies</h4>
          <ul className="tag-list">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>

          <div className="modal-actions">
            {project.liveUrl && <a className="button button-dark" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>}
            {project.videoUrl && <a className="button button-ghost" href={project.videoUrl} target="_blank" rel="noreferrer"><PlayCircle size={16} /> Watch demo</a>}
            <a className="button button-ghost" href={project.repoUrl} target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub repository</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  const triggerRef = useRef(null);

  const openProject = useCallback((project, trigger) => { triggerRef.current = trigger; setOpen(project); }, []);
  const close = useCallback(() => {
    setOpen(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <section className="projects-section section-pad" id="projects">
      <div className="section-wrap">
        <div className="section-kicker" data-reveal>03 / SELECTED WORK</div>
        <div className="section-heading-row" data-reveal>
          <h2>Projects with <i>purpose.</i></h2>
          <p>Academic, hackathon, and personal work that reflects what I’m learning and building, from AI platforms to full-stack applications.</p>
        </div>

        <div className="subsection-label" data-reveal><Sparkles size={14} /> AI-POWERED · FEATURED</div>
        <div className="featured-list">
          {featured.map((p, i) => <FeaturedProject key={p.id} project={p} onOpen={openProject} reverse={i % 2 === 1} />)}
        </div>

        <div className="subsection-label" data-reveal>FULL-STACK & WEB</div>
        <div className="project-grid">
          {others.map((p, i) => <ProjectCard key={p.id} project={p} onOpen={openProject} index={i} />)}
        </div>
      </div>
      {open && <ProjectModal project={open} onClose={close} />}
    </section>
  );
}
