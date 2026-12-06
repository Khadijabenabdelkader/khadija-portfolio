import React, { useState } from 'react';
import { skillGroups, spokenLanguages } from '../data/skills.js';
import { useTilt } from '../hooks/useMotion.js';

function SkillCard({ group, index, dimmed }) {
  const ref = useTilt(6);
  return (
    <article
      ref={ref}
      className={`skill-card tilt${group.wide ? ' wide' : ''}${dimmed ? ' is-dimmed' : ''}`}
      data-reveal
      style={{ '--delay': `${(index % 3) * 90}ms` }}
      aria-hidden={dimmed || undefined}
    >
      <div className="skill-card-heading">
        <span className="skill-index">{group.number}</span>
        {group.learning ? <span className="learning-pill"><span className="pulse-dot" /> Learning</span> : <span className="skill-card-symbol">✳</span>}
      </div>
      <h3>{group.title}</h3>
      <p className="skill-description">{group.description}</p>
      <ul className="skill-logo-grid">
        {group.items.map(({ name, devicon, Icon, color }, i) => (
          <li className="skill-logo-item" key={name} style={{ '--item-index': i }}>
            <span className="skill-logo-box">
              {devicon ? <i className={`${devicon} skill-tech-icon`} style={color ? { color } : undefined} aria-hidden="true" /> : <Icon className="skill-lucide" size={26} aria-hidden="true" />}
            </span>
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <span className="tilt-glare" aria-hidden="true" />
    </article>
  );
}

export default function Skills() {
  const [filter, setFilter] = useState('all');
  const tabs = [{ id: 'all', title: 'All' }, ...skillGroups];

  return (
    <section className="skills-section section-pad" id="skills">
      <div className="section-wrap">
        <div className="section-kicker" data-reveal>04 / MY TOOLKIT <span className="toolkit-kicker-line" /></div>
        <div className="toolkit-heading" data-reveal>
          <div>
            <span className="toolkit-overline">BUILT THROUGH PRACTICE</span>
            <h2>Tools I use to <i>make things.</i></h2>
          </div>
          <p>A growing collection of technologies I use to design, develop, experiment, and bring ideas to life.</p>
        </div>

        <div className="skill-filters" role="group" aria-label="Filter skills by category" data-reveal>
          {tabs.map((t) => (
            <button key={t.id} className={filter === t.id ? 'is-active' : ''} aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}>
              {t.title}
            </button>
          ))}
        </div>

        <div className="toolkit-orbit">
          <span className="toolkit-decoration decoration-one" aria-hidden="true">✳</span>
          <span className="toolkit-decoration decoration-two" aria-hidden="true">✦</span>
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <SkillCard key={group.id} group={group} index={i} dimmed={filter !== 'all' && filter !== group.id} />
            ))}
          </div>
        </div>

        <div className="languages-row" data-reveal>
          <span className="languages-label">LANGUAGES</span>
          {spokenLanguages.map(([lang, level]) => <div key={lang}><strong>{lang}</strong><small>{level}</small></div>)}
        </div>
      </div>
    </section>
  );
}
