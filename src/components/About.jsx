import { useEffect, useRef, useState } from 'react';
import Section from './Section.jsx';
import Icon3D from './Icon3D.jsx';
import TiltCard from './TiltCard.jsx';
import { about, education, leadership, stats } from '../data.js';

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      setN(value);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1200;
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref} className="stat-value">
      {n}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <Section id="about" title="About me" kicker="$ whoami" icon={{ name: 'user', color: 'cobalt', accent: 'lime' }}>
      <div className="stats">
        {stats.map((s, i) => (
          <TiltCard key={s.label} as="div" className="stat stagger" style={{ '--i': i }}>
            <Counter value={s.value} suffix={s.suffix} />
            <span className="stat-label">{s.label}</span>
          </TiltCard>
        ))}
      </div>
      <div className="about-grid">
        <div className="prose">
          {about.map((p, i) => (
            <p key={i} className="stagger" style={{ '--i': i + 2 }}>
              {p}
            </p>
          ))}
        </div>
        <TiltCard as="aside" className="side-card stagger" style={{ '--i': 3 }}>
          <div className="side-head">
            <Icon3D name="cap" color="cobalt" accent="lime" size={52} />
            <h3 className="mono small-head">Education</h3>
          </div>
          {education.map((e) => (
            <div key={e.school} className="edu">
              <p className="edu-degree">{e.degree}</p>
              <p className="edu-school">{e.school}</p>
              <p className="mono muted">
                {e.period} · {e.place}
              </p>
              {e.note && <p className="muted small">{e.note}</p>}
            </div>
          ))}
          <div className="side-head">
            <Icon3D name="star" color="lime" accent="coral" size={52} delay={0.8} />
            <h3 className="mono small-head">Leadership</h3>
          </div>
          {leadership.map((l) => (
            <p key={l} className="small">
              {l}
            </p>
          ))}
        </TiltCard>
      </div>
    </Section>
  );
}
