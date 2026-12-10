import React from 'react';
import { GraduationCap, CheckCircle2 } from 'lucide-react';
import { useTilt } from '../hooks/useMotion.js';

const EDUCATION = [
  {
    status: 'current',
    period: '2025 – 2028',
    statusLabel: 'In progress',
    degree: 'Engineering Cycle',
    field: 'Téléinformatique',
    school: 'ISITCOM',
    schoolFull: 'Institut Supérieur d’Informatique et des Technologies de Communication',
    text: 'Second-year engineering-cycle student developing skills across software engineering, computing, and communication technologies.',
    tag: 'Engineering studies',
    progress: { label: 'Year 2 of 3', value: 2 / 3 },
  },
  {
    status: 'done',
    period: '2022 – 2025',
    statusLabel: 'Completed',
    degree: 'Licence (Bachelor’s Degree) in Computer Science',
    field: 'Software Engineering',
    school: 'ISIMM',
    schoolFull: 'Institut Supérieur d’Informatique et de Mathématiques de Monastir',
    text: 'Foundation in software design and development, programming, databases, and web application development.',
    tag: 'Génie Logiciel',
  },
];

function EducationCard({ item, index }) {
  const ref = useTilt(4);
  const current = item.status === 'current';
  return (
    <article className={`timeline-item ${item.status}`} data-reveal style={{ '--delay': `${index * 140}ms` }}>
      <div className="timeline-marker">{current ? <GraduationCap size={19} /> : <CheckCircle2 size={19} />}</div>
      <div className="timeline-card tilt" ref={ref}>
        <div className="timeline-aside">
          <span className="timeline-school">{item.school}</span>
          <span className="timeline-date">{item.period}</span>
          <span className={`status-pill ${item.status}`}>{current && <span className="pulse-dot" />}{item.statusLabel}</span>
        </div>
        <div className="timeline-main">
        <h3>{item.degree} <i>{item.field}</i></h3>
        <p className="institution">{item.schoolFull}</p>
        <p>{item.text}</p>
        {item.progress && (
          <div className="cycle-progress" aria-label={`Progress: ${item.progress.label}`}>
            <span className="cycle-track"><span className="cycle-fill" style={{ '--p': item.progress.value }} /></span>
            <small>{item.progress.label}</small>
          </div>
        )}
        <span className="timeline-tag">{item.tag}</span>
        </div>
        <span className="tilt-glare" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function Education() {
  return (
    <section className="education-section section-pad" id="education">
      <div className="section-wrap">
        <div className="section-kicker" data-reveal>02 / THE LEARNING JOURNEY</div>
        <div className="section-heading-row" data-reveal><h2>My <i>education.</i></h2><p>Building a solid foundation, one step at a time.</p></div>
        <div className="timeline" data-reveal>
          <span className="timeline-line" aria-hidden="true" />
          {EDUCATION.map((item, i) => <EducationCard key={item.school} item={item} index={i} />)}
        </div>
      </div>
    </section>
  );
}
