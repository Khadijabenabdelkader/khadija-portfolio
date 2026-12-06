import React, { useState } from 'react';
import { ArrowUpRight, Mail, Copy, Check, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons.jsx';
import { PROFILE } from '../data/profile.js';
import { useScrollState, useTilt } from '../hooks/useMotion.js';

const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Hello Khadija - Let's connect")}`;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const cardRef = useTilt(4);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="section-wrap contact-inner">
        <div className="section-kicker" data-reveal>06 / YOUR TURN</div>
        <div className="contact-grid">
          <div data-reveal>
            <h2>Have a good idea?<br /><i>Let’s build it.</i></h2>
            <p>I’m happy to connect about internships, remote opportunities, collaborations, or ideas involving thoughtful technology and creative problem-solving.</p>
            <ul className="contact-topics" aria-label="Open to">
              <li>Internships</li><li>Remote opportunities</li><li>Collaborations</li><li>Hackathons</li>
            </ul>
          </div>
          <div className="contact-card contact-card-featured tilt" ref={cardRef} data-reveal style={{ '--delay': '120ms' }}>
            <span className="contact-icon"><Mail size={22} /></span>
            <span className="contact-card-label">LET’S START A CONVERSATION</span>
            <h3>Have something in mind?</h3>
            <p>Whether it’s a remote internship, a project collaboration, or an idea you’d like to explore, I’d love to hear from you.</p>
            <div className="contact-actions">
              <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="button button-dark button-shine">Let’s talk <ArrowUpRight size={17} /></a>
              <button type="button" className={`copy-email${copied ? ' is-copied' : ''}`} onClick={copyEmail}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Email copied' : 'Copy email'}</span>
              </button>
            </div>
            <span className="sr-only" role="status" aria-live="polite">{copied ? 'Email address copied to clipboard' : ''}</span>
            <div className="contact-socials">
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><GithubIcon size={17} /> GitHub</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon size={17} /> LinkedIn</a>
            </div>
            <small>{PROFILE.email}</small>
            <span className="tilt-glare" aria-hidden="true" />
          </div>
        </div>
        <div className="contact-bottom"><span>Made with care, curiosity & a little coffee. <span className="tiny-dot" aria-hidden="true" /></span><a href="#home">Back to top ↑</a></div>
      </div>
    </section>
  );
}

export function BackToTop() {
  const { y } = useScrollState();
  return (
    <a href="#home" className={`back-to-top${y > 900 ? ' is-visible' : ''}`} aria-label="Back to top" tabIndex={y > 900 ? 0 : -1}>
      <ArrowUp size={18} />
    </a>
  );
}
