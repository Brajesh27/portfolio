import Section from './Section.jsx';
import Icon3D from './Icon3D.jsx';
import TiltCard from './TiltCard.jsx';
import { skills } from '../data.js';

export default function Skills() {
  const all = skills.flatMap((g) => g.items);
  return (
    <Section id="skills" title="Skills" kicker="cat package.json | jq .dependencies" icon={{ name: 'layers', color: 'coral', accent: 'cobalt' }}>
      <div className="skills">
        {skills.map((g, i) => (
          <TiltCard key={g.label} as="div" className="skill-group stagger" style={{ '--i': i }}>
            <Icon3D {...g.icon} size={60} delay={i * 0.4} />
            <h3 className="mono small-head">{g.label}</h3>
            <div className="chips">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...all, ...all].map((s, i) => (
            <span key={i}>
              {s} <b>✦</b>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
