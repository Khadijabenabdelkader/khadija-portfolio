import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Download, Globe2, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons.jsx';
import { PROFILE } from '../data/profile.js';
import { useTilt, prefersReducedMotion } from '../hooks/useMotion.js';
import { Cube, Gyro, Pearl } from './Shapes3D.jsx';

const ROLES = ['Teleinformatics engineering student', 'Software developer', 'Full-stack & AI enthusiast'];

// Floating chips use skills already in the portfolio; depth is their translateZ.
const CHIPS = [
  { label: 'React', icon: 'devicon-react-original colored', cls: 'chip-1' },
  { label: 'Spring Boot', icon: 'devicon-spring-original colored', cls: 'chip-2' },
  { label: 'Python', icon: 'devicon-python-plain colored', cls: 'chip-3' },
  { label: 'Node.js', icon: 'devicon-nodejs-plain colored', cls: 'chip-4' },
];

function RoleRotator() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2800);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="role-rotator">
      {/* Screen readers get the full list once instead of a changing word. */}
      <span className="sr-only">{ROLES.join(', ')}</span>
      <span className="role-window" aria-hidden="true">
        {ROLES.map((role, i) => {
          // The outgoing role exits upward while the next one enters from below, so they never overlap.
          const prev = (index - 1 + ROLES.length) % ROLES.length;
          const state = i === index ? ' is-current' : i === prev ? ' is-prev' : '';
          return <span key={role} className={`role${state}`}>{role}</span>;
        })}
      </span>
    </span>
  );
}

/** Decorative network constellation, a nod to teleinformatics. */
function NetworkField() {
  const nodes = [[60, 80], [180, 40], [300, 120], [420, 60], [520, 170], [130, 210], [260, 260], [400, 300], [560, 330], [40, 330]];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [2, 6], [6, 7], [4, 7], [7, 8], [5, 9], [6, 9]];
  return (
    <svg className="network-field" viewBox="0 0 600 380" aria-hidden="true" focusable="false">
      {links.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} style={{ '--i': i }} />
      ))}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} style={{ '--i': i }} />)}
    </svg>
  );
}

export default function Hero() {
  const stageRef = useTilt(10);
  const title = [['Thoughtful', ''], ['code.', ''], ['Meaningful', 'accent'], ['solutions.', '']];

  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-ambient" aria-hidden="true" data-parallax="0.15"><span className="blob blob-a" /><span className="blob blob-b" /><span className="blob blob-c" /></div>

      <div className="hero-copy">
        
        <div className="eyebrow intro" style={{ '--d': 1 }}><span className="eyebrow-line" /> SOFTWARE ENGINEERING · FULL-STACK · AI</div>
        <h1 aria-label="Thoughtful code. Meaningful solutions.">
          {title.map(([word, cls], i) => (
            <React.Fragment key={word}>
              <span className="word-mask" aria-hidden="true"><span className={`word ${cls}`} style={{ '--w': i }}>{word}</span></span>
              {i === 1 ? <br /> : ' '}
            </React.Fragment>
          ))}
        </h1>
        <p className="hero-lead intro" style={{ '--d': 4 }}>
          Hi, I’m <strong>Khadija Ben Abdelkader</strong>, a second-year Teleinformatics engineering student and software developer who enjoys turning ideas into useful, human-centered digital experiences.
        </p>
        <p className="hero-role intro" style={{ '--d': 5 }}><span className="role-dot" /> <RoleRotator /></p>
        <p className="hero-note intro" style={{ '--d': 5 }}>Currently exploring full-stack development, real-time applications, and AI-powered tools.</p>
        <div className="hero-actions intro" style={{ '--d': 6 }}>
          <a href="#projects" className="button button-dark button-shine">Explore my work <ArrowRight size={17} /></a>
          <div className="cv-group" role="group" aria-label="Download CV">
            <span className="cv-label"><Download size={15} /> CV</span>
            <a href={PROFILE.cvEnglish} download>English</a>
            <a href={PROFILE.cvFrench} download>Français</a>
          </div>
        </div>
        <div className="hero-socials intro" style={{ '--d': 7 }}>
          <a href={PROFILE.github} target="_blank" rel="noreferrer"><GithubIcon size={17} /> GitHub <ArrowUpRight size={13} /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
          <span className="social-separator" />
          <span className="location"><Globe2 size={15} /> Tunisia</span>
        </div>
      </div>

      <div className="hero-visual intro" style={{ '--d': 3 }}>
        <NetworkField />
        <div className="hero-stage" ref={stageRef}>
          <div className="portrait-backdrop" />
          <div className="portrait-frame">
            <img src="/images/khadija.jpg" alt="Portrait of Khadija Ben Abdelkader" width="365" height="460" fetchpriority="high" />
          </div>
          <div className="portrait-caption glass"><span className="caption-orbit" aria-hidden="true"><i /></span><div><strong>Curious by nature</strong><small>Building, learning, improving.</small></div></div>
          <div className="floating-note glass"><Sparkles size={17} /><span>Always learning<br /><b>one project at a time</b></span></div>
          {CHIPS.map((chip) => (
            <span key={chip.label} className={`tech-chip glass ${chip.cls}`} aria-hidden="true">
              <i className={chip.icon} /> {chip.label}
            </span>
          ))}
          <Cube className="hero-cube" size={52} depth={0.9} />
          <Gyro className="hero-gyro" size={78} depth={0.5} />
          <Pearl className="hero-pearl-a" size={22} depth={1} />
          <Pearl className="hero-pearl-b" size={12} tone="sand" depth={0.6} />
        </div>
      </div>

      <a className="scroll-cue" href="#about"><span /> SCROLL TO DISCOVER</a>
    </section>
  );
}
