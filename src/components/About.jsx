import React from 'react';
import { ArrowUpRight, Code2, BrainCircuit, Activity, Users } from 'lucide-react';
import { useCountUp, useTilt } from '../hooks/useMotion.js';
import { projects } from '../data/projects.js';
import { Gyro, Pearl } from './Shapes3D.jsx';

/** The new personal photo: arched frame, rotating gradient border, tilt + scroll parallax. */
function AboutPhoto() {
  const ref = useTilt(8);
  return (
    <div className="about-photo-wrap" data-parallax="0.06">
      <div className="about-photo tilt" ref={ref}>
        <span className="photo-halo" aria-hidden="true" />
        <span className="photo-plate" aria-hidden="true" />
        <div className="photo-frame">
          <img src="/images/khadija2.webp" alt="Khadija Ben Abdelkader standing in a bright modern office, wearing a black blazer and a cream headscarf." width="900" height="985" loading="lazy" decoding="async" />
        </div>
        <div className="photo-badge glass">
          <span className="pulse-dot" />
          <span><b>ISITCOM</b> · Teleinformatics engineering</span>
        </div>
        <span className="tilt-glare" aria-hidden="true" />
      </div>
      <Gyro className="ab-gyro" size={70} depth={0.7} />
      <Pearl className="ab-pearl-a" size={20} depth={1} />
      <Pearl className="ab-pearl-b" size={11} tone="sand" depth={0.5} />
    </div>
  );
}

// Interests taken from the existing introduction text.
const FOCUS = [
  { icon: Code2, title: 'Full-stack development', text: 'From interface to API to database, understanding how the pieces fit together.' },
  { icon: BrainCircuit, title: 'AI-powered tools', text: 'Assistants and analyzers that make people more productive and better informed.' },
  { icon: Activity, title: 'Real-time applications', text: 'Live status updates and communication between users and systems.' },
  { icon: Users, title: 'Collaboration', text: 'Team projects, hackathons, and remote work on useful digital products.' },
];

function FocusCard({ item, index }) {
  const ref = useTilt(8);
  const Icon = item.icon;
  return (
    <article className="focus-card tilt" ref={ref} data-reveal style={{ '--delay': `${index * 80}ms` }}>
      <span className="focus-icon"><Icon size={19} /></span>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <span className="tilt-glare" aria-hidden="true" />
    </article>
  );
}

function Stat({ value, pad = 2, label, symbol }) {
  const [ref, n] = useCountUp(value ?? 0);
  return (
    <div ref={ref}>
      <span className="stat-number">{symbol ?? String(n).padStart(pad, '0')}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <section className="section-wrap about-section section-pad" id="about">
      <div className="section-kicker" data-reveal>01 / A LITTLE INTRODUCTION</div>
      <div className="about-grid">
        <div className="about-photo-col" data-reveal>
          <AboutPhoto />
        </div>
        <div className="about-body" data-reveal style={{ '--delay': '120ms' }}>
          <h2>Developer in progress,<br /><i>problem-solver at heart.</i></h2>
          <p className="large-copy">I’m a software developer and second-year engineering-cycle student in Teleinformatics at ISITCOM, with a Bachelor’s degree in Computer Science specialising in Software Engineering from ISIMM.</p>
          <p>I enjoy building practical applications, understanding how the pieces fit together, and learning new technologies by using them to solve real problems. My work includes training-management platforms, e-commerce experiences, smart logistics, and AI-assisted developer tools.</p>
          <p>I’m motivated by continuous learning, collaborative work, and opportunities to contribute to useful digital products. I’m especially interested in full-stack development, AI, and remote collaboration.</p>

          <div className="journey" aria-label="Academic journey">
            <div className="journey-stop done">
              <span className="journey-year">2022 – 2025</span>
              <strong>ISIMM</strong>
              <small>Licence · Software Engineering</small>
            </div>
            <div className="journey-path" aria-hidden="true"><span className="journey-dot" /></div>
            <div className="journey-stop now">
              <span className="journey-year">2025 – 2028</span>
              <strong>ISITCOM</strong>
              <small>Engineering · Teleinformatics</small>
            </div>
            <p className="journey-caption">From building software to engineering the networks it runs on.</p>
          </div>
          <a href="#contact" className="underlined-link">Let’s connect <ArrowUpRight size={16} /></a>
        </div>
      </div>

      <div className="focus-grid">
        {FOCUS.map((item, i) => <FocusCard key={item.title} item={item} index={i} />)}
      </div>

      <div className="mini-stats" data-reveal>
        <Stat value={1} label={<>Engineering cycle<br />in Téléinformatique</>} />
        <Stat value={projects.length} label={<>Featured projects<br />and experiments</>} />
        <Stat symbol="∞" label={<>Things to learn<br />and build</>} />
      </div>
    </section>
  );
}
