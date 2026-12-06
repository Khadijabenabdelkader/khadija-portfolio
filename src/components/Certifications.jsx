import React, { useState } from 'react';
import { Award, ExternalLink, Eye, Users, CalendarDays } from 'lucide-react';
import { certifications } from '../data/certifications.js';
import { useTilt } from '../hooks/useMotion.js';
import Dialog, { useDialogTrigger } from './Dialog.jsx';
import { Gyro, Pearl } from './Shapes3D.jsx';

function CertCard({ cert, index, onOpen }) {
  // Only the certificate preview tilts in 3D; the card's text never rotates, so it stays crisp.
  const stageRef = useTilt(12);
  const Icon = cert.icon;
  return (
    <article className={`cert-card cert-${cert.accent}`} data-reveal style={{ '--delay': `${index * 140}ms` }}>
      <button type="button" className="cert-stage tilt" ref={stageRef} onClick={(e) => onOpen(cert, e.currentTarget)} aria-label={`View certificate: ${cert.title}`}>
        <span className="cert-paper cert-paper-back" aria-hidden="true" />
        <span className="cert-paper">
          <img src={cert.preview} alt="" loading="lazy" decoding="async" />
        </span>
        <span className="cert-zoom" aria-hidden="true"><Eye size={15} /> Preview</span>
        <span className="tilt-glare" aria-hidden="true" />
      </button>

      <div className="cert-info">
        <div className="cert-meta">
          <span className="cert-org"><span className="cert-org-mark" aria-hidden="true"><Icon size={15} /></span>{cert.org}</span>
          <span className="cert-type"><Award size={12} /> {cert.type}</span>
        </div>
        <h3>{cert.title}{cert.short && cert.accent === 'hpc' && <small> ({cert.short})</small>}</h3>
        {(cert.team || cert.date) && (
          <p className="cert-facts">
            {cert.team && <span><Users size={13} /> {cert.team}</span>}
            {cert.date && <span><CalendarDays size={13} /> {cert.date}</span>}
          </p>
        )}
        <p className="cert-desc">{cert.description}</p>
        {cert.highlight && <p className="cert-highlight">{cert.highlight}</p>}
        <ul className="tag-list" aria-label="Topics">{cert.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="cert-actions">
          <button type="button" className="button button-dark button-shine" onClick={(e) => onOpen(cert, e.currentTarget)}>
            <Eye size={15} /> View certificate
          </button>
          <a className="button button-ghost" href={cert.pdf} target="_blank" rel="noreferrer">
            Open PDF <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

function CertModal({ cert, onClose }) {
  return (
    <Dialog labelledBy="cert-title" className={`modal-cert cert-${cert.accent}`} onClose={onClose}>
      <div className="cert-lightbox"><img src={cert.preview} alt={cert.previewAlt} /></div>
      <div className="modal-body">
        <span className="featured-category">{cert.org} · {cert.type}</span>
        <h3 id="cert-title">{cert.title}</h3>
        {(cert.team || cert.date) && (
          <p className="cert-facts">
            {cert.team && <span><Users size={13} /> {cert.team}</span>}
            {cert.date && <span><CalendarDays size={13} /> {cert.date}</span>}
          </p>
        )}
        <p>{cert.description}</p>
        {cert.highlight && <p className="cert-highlight">{cert.highlight}</p>}
        {cert.learned && (
          <>
            <h4>What I explored and learned</h4>
            <div className="learned-grid">
              {cert.learned.map(([title, text]) => <div key={title} className="learned-item"><strong>{title}</strong><p>{text}</p></div>)}
            </div>
          </>
        )}
        <h4>Topics</h4>
        <ul className="tag-list">{cert.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="modal-actions">
          <a className="button button-dark" href={cert.pdf} target="_blank" rel="noreferrer">Open the PDF certificate <ExternalLink size={15} /></a>
        </div>
      </div>
    </Dialog>
  );
}

export default function Certifications() {
  const [open, setOpen] = useState(null);
  const { open: openCert, close } = useDialogTrigger(setOpen);

  return (
    <section className="certs-section section-pad" id="certifications">
      <div className="certs-depth" aria-hidden="true">
        <Gyro className="ct-gyro" size={110} depth={0.6} speed={0.1} />
        <Pearl className="ct-pearl-a" size={30} depth={0.9} speed={0.18} />
        <Pearl className="ct-pearl-b" size={16} tone="sand" depth={0.6} speed={0.12} />
      </div>
      <div className="section-wrap">
        <div className="section-kicker" data-reveal>05 / CONTINUOUS LEARNING</div>
        <div className="section-heading-row" data-reveal>
          <h2>Certifications <i>& learning.</i></h2>
          <p>Hands-on programs that keep pushing me further into AI, deep learning, and high-performance computing.</p>
        </div>
        <div className="certs-grid">
          {certifications.map((c, i) => <CertCard key={c.id} cert={c} index={i} onOpen={openCert} />)}
        </div>
      </div>
      {open && <CertModal cert={open} onClose={close} />}
    </section>
  );
}
