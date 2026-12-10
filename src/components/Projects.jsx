import React, { useRef, useState } from 'react';
import { ArrowRight, PlayCircle, ExternalLink, Sparkles } from 'lucide-react';
import Dialog, { useDialogTrigger } from './Dialog.jsx';
import { Cube, Gyro, Pearl } from './Shapes3D.jsx';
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

      <span className="tilt-glare" aria-hidden="true" />
    </div>
  );
}

function FeaturedProject({ project, onOpen, reverse }) {
  const Icon = project.icon;
  return (
    <article className={`featured-card accent-${project.accent}${reverse ? ' reverse' : ''}`} data-reveal>
      <div className="featured-visual">
        <FeaturedPreview project={project} />
        {/* Real concepts from the project, listed under the screenshot so they never cover it. */}
        {project.criteria && (
          <div className="featured-extras">
            <span className="featured-extras-title">Reliability criteria</span>
            <ul>{project.criteria.map((c) => <li key={c}><i aria-hidden="true" />{c}</li>)}</ul>
          </div>
        )}
        {project.tools && (
          <div className="featured-extras">
            <span className="featured-extras-title">Four AI tools</span>
            <ul>{project.tools.map(({ name, icon: ToolIcon }) => <li key={name}><ToolIcon size={14} aria-hidden="true" />{name}</li>)}</ul>
          </div>
        )}
      </div>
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
            <GithubIcon size={16} /> GitHub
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
    <article className={`project-card tilt ${project.tone}`} ref={ref} data-reveal style={{ '--delay': `${(index % 3) * 110}ms` }}
      onPointerEnter={startPreview} onPointerLeave={stopPreview}>
      <div className="project-media">
        <span className="project-icon" aria-hidden="true"><Icon size={18} /></span>
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
        {videoOn && (
          <video ref={videoRef} src={project.videoUrl} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
        )}
        {project.videoUrl && <span className="media-hint" aria-hidden="true"><PlayCircle size={13} /> Hover to preview</span>}
      </div>
      <div className="project-info">
        <span className="project-meta"><span className="project-num">{project.number}</span> {project.category}</span>
        <h3>{project.title}</h3>
        <span className="project-subtitle">{project.subtitle}</span>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="project-links">
          <button className="project-more" onClick={(e) => onOpen(project, e.currentTarget)}>View details <ArrowRight size={15} /></button>
          <span className="project-icon-links">
            <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title}: GitHub repository`} title="GitHub repository"><GithubIcon size={17} /></a>
            {project.videoUrl && <a href={project.videoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title}: watch demo`} title="Watch demo"><PlayCircle size={18} /></a>}
          </span>
        </div>
      </div>
      <span className="tilt-glare" aria-hidden="true" />
    </article>
  );
}

/* ---------- Details dialog ---------- */

function ProjectModal({ project, onClose }) {
  const Icon = project.icon;
  return (
    <Dialog labelledBy="modal-title" className={project.featured ? `accent-${project.accent}` : ''} onClose={onClose}>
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
    </Dialog>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  const { open: openProject, close } = useDialogTrigger(setOpen);

  return (
    <section className="projects-section section-pad" id="projects">
      <div className="projects-depth" aria-hidden="true">
        <span className="perspective-floor" />
        <Cube className="pj-cube" size={64} depth={0.8} speed={0.12} />
        <Gyro className="pj-gyro" size={96} depth={0.5} speed={0.08} />
        <Pearl className="pj-pearl-a" size={26} depth={1} speed={0.2} />
        <Pearl className="pj-pearl-b" size={14} tone="sand" depth={0.7} speed={0.15} />
      </div>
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
