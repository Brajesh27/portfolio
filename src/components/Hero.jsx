import { useEffect, useState } from 'react';
import { profile } from '../data.js';
import HeroScene from './HeroScene.jsx';
import Magnetic from './Magnetic.jsx';
import Terminal from './Terminal.jsx';

function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === word) delay = 1600;
    if (deleting && text === '') delay = 300;
    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, i, words]);

  return (
    <span className="typewriter">
      {text}
      <span className="caret" />
    </span>
  );
}

function SplitWord({ text, offset = 0, className = '' }) {
  return (
    <span className={`word ${className}`}>
      {[...text].map((ch, k) => (
        <span key={k} className="char" style={{ animationDelay: `${offset + k * 0.035}s` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [first, middle, last] = profile.name.split(' ');

  return (
    <section id="top" className="hero">
      <HeroScene />
      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-status fade-up" style={{ animationDelay: '0.1s' }}>
            <span className="dot" /> Open to co-op · May 2027 · {profile.location}
          </p>
          <h1 aria-label={profile.name}>
            <SplitWord text={first} offset={0.15} />{' '}
            <SplitWord text={middle} offset={0.3} />
            <br />
            <SplitWord text={last} offset={0.55} className="hl" />
          </h1>
          <p className="hero-role fade-up" style={{ animationDelay: '0.9s' }}>
            <Typewriter words={profile.roles} />
          </p>
          <p className="hero-tagline fade-up" style={{ animationDelay: '1.05s' }}>
            {profile.tagline}
          </p>
          <div className="hero-actions fade-up" style={{ animationDelay: '1.2s' }}>
            <Magnetic>
              <a className="btn btn-lime" href="#projects">
                See my work →
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </Magnetic>
            {profile.resumeUrl && (
              <Magnetic>
                <a className="btn btn-ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  Résumé
                </a>
              </Magnetic>
            )}
          </div>
        </div>
        <div className="hero-term fade-up" style={{ animationDelay: '0.5s' }}>
          <Terminal />
        </div>
      </div>
    </section>
  );
}
