import useReveal from '../useReveal.js';
import Magnetic from './Magnetic.jsx';
import Icon3D from './Icon3D.jsx';
import { profile } from '../data.js';

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" className="contact-band reveal" ref={ref}>
      <div className="section-inner contact-inner">
        <div className="contact-icon stagger" style={{ '--i': 0 }}>
          <Icon3D name="rocket" color="lime" accent="coral" size={150} />
        </div>
        <div>
          <p className="pr-line stagger" style={{ '--i': 0 }}>
            <span className="pr-open">● Open</span> sai-brajesh wants to merge <b>1 developer</b> into <b>your-team:main</b>
          </p>
          <h2 className="contact-title stagger" style={{ '--i': 1 }}>
            Ready to merge?
          </h2>
          <p className="contact-lead stagger" style={{ '--i': 2 }}>
            I’m looking for an 8-month (or 4-month) software co-op starting May 2027, and I’m happy to relocate.
            All checks have passed. Let’s talk.
          </p>
          <div className="hero-actions stagger" style={{ '--i': 3 }}>
            {profile.email && (
              <Magnetic>
                <a className="btn btn-lime" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </Magnetic>
            )}
            <Magnetic>
              <a
                className={`btn ${profile.email ? 'btn-ghost' : 'btn-lime'}`}
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Message me on LinkedIn →
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
                github.com/Brajesh27
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
