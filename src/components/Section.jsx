import useReveal from '../useReveal.js';
import Icon3D from './Icon3D.jsx';

// Each section reads like a passing test suite.
export default function Section({ id, title, kicker, icon, tone = '', children }) {
  const ref = useReveal();
  return (
    <section id={id} className={`section reveal ${tone}`} ref={ref}>
      <div className="section-inner">
        <header className="section-head">
          {icon && <Icon3D {...icon} size={76} />}
          <div>
            <h2>{title}</h2>
            {kicker && <p className="kicker">{kicker}</p>}
          </div>
          <span className="suite-pass">✓ passing</span>
        </header>
        {children}
      </div>
    </section>
  );
}
