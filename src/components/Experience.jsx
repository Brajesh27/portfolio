import Section from './Section.jsx';
import Icon3D from './Icon3D.jsx';
import { experience } from '../data.js';

// Experience shown as a git log, newest commit first.
export default function Experience() {
  const log = [...experience].sort((a, b) => (a.branch === 'main' ? -1 : b.branch === 'main' ? 1 : 0));
  return (
    <Section
      id="experience"
      title="Experience"
      kicker="git log --graph --oneline career"
      icon={{ name: 'briefcase', color: 'coral', accent: 'lime' }}
    >
      <ol className="gitlog">
        {log.map((x, i) => (
          <li key={x.hash} className="commit stagger" style={{ '--i': i }}>
            <span className="commit-node" />
            <div className="commit-card">
              <div className="commit-meta">
                <span className="hash">{x.hash}</span>
                <span className={`branch b-${x.branch}`}>{x.branch}</span>
                <span className="when">{x.period}</span>
              </div>
              <div className="commit-main">
                <Icon3D {...x.icon} size={58} delay={i * 0.5} />
                <div>
                  <h3>{x.role}</h3>
                  <p className="commit-org">
                    {x.org} · {x.place}
                  </p>
                </div>
              </div>
              <ul className="commit-points">
                {x.points.map((pt) => (
                  <li key={pt}>
                    <span className="plus">+</span> {pt}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
