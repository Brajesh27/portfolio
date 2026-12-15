import Section from './Section.jsx';
import Icon3D from './Icon3D.jsx';
import TiltCard from './TiltCard.jsx';
import { projects } from '../data.js';

export default function Projects() {
  return (
    <Section id="projects" tone="dark" title="Projects" kicker="2 builds · 1 running in production" icon={{ name: 'code', color: 'lime', accent: 'cobalt' }}>
      <div className="projects">
        {projects.map((p, i) => (
          <TiltCard key={p.name} className="project stagger" style={{ '--i': i }}>
            <div className="project-top">
              <Icon3D {...p.icon} size={84} delay={i * 0.6} />
              <span className={`tag ${p.status === 'In use' ? 'tag-live' : ''}`}>
                <span className="pulse" /> {p.status}
              </span>
            </div>
            <h3>{p.name}</h3>
            <p className="project-summary">{p.summary}</p>
            <ul className="project-points">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="chips">
              {p.stack.map((s) => (
                <span key={s} className="chip chip-code">
                  {s}
                </span>
              ))}
            </div>
            {(p.repo || p.demo) && (
              <div className="project-links">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    Code ↗
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    Live demo ↗
                  </a>
                )}
              </div>
            )}
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}
