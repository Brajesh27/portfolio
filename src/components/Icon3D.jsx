import { useId, useRef } from 'react';

// Glossy "extruded" 3D icons drawn in SVG, wrapped in a tilt-on-hover, floating tile.
// Each icon is a list of parts; coloured parts get a darker extrusion behind them,
// a lit gradient on the face and a soft gloss on top.

const PALETTES = {
  amber: ['#ffd37a', '#f0a531', '#a8640f'],
  teal: ['#8af0e3', '#25b9a8', '#0f6e66'],
  coral: ['#ffb0a0', '#ff6b57', '#b03424'],
  sky: ['#a9d6ff', '#4a9dff', '#1c58a8'],
  lime: ['#efffb8', '#c6ff3d', '#6f9a0c'],
  cobalt: ['#9fa8ff', '#2b3cff', '#121b8f'],
};

function gearPath(cx, cy, rOut, rIn, teeth) {
  const pts = [];
  for (let i = 0; i < teeth * 2; i++) {
    const r = i % 2 === 0 ? rOut : rIn;
    const a0 = (Math.PI * i) / teeth - Math.PI / (teeth * 2.6);
    const a1 = (Math.PI * i) / teeth + Math.PI / (teeth * 2.6);
    pts.push([cx + r * Math.cos(a0), cy + r * Math.sin(a0)]);
    pts.push([cx + r * Math.cos(a1), cy + r * Math.sin(a1)]);
  }
  return 'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join('L') + 'Z';
}

// tone: 'main' | 'accent' | 'white'
const ICONS = {
  code: [
    { el: 'rect', p: { x: 14, y: 16, width: 72, height: 64, rx: 16 }, tone: 'main' },
    { el: 'path', p: { d: 'M40 36 L28 48 L40 60', fill: 'none', strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' }, tone: 'white', stroke: true },
    { el: 'path', p: { d: 'M60 36 L72 48 L60 60', fill: 'none', strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' }, tone: 'white', stroke: true },
    { el: 'path', p: { d: 'M53 32 L47 64', fill: 'none', strokeWidth: 6, strokeLinecap: 'round' }, tone: 'white', stroke: true },
  ],
  user: [
    { el: 'path', p: { d: 'M18 82 C18 62 32 54 50 54 C68 54 82 62 82 82 Z' }, tone: 'main' },
    { el: 'circle', p: { cx: 50, cy: 32, r: 17 }, tone: 'accent' },
  ],
  briefcase: [
    { el: 'path', p: { d: 'M36 32 V24 a6 6 0 0 1 6 -6 h16 a6 6 0 0 1 6 6 V32', fill: 'none', strokeWidth: 7 }, tone: 'accent', stroke: true },
    { el: 'rect', p: { x: 12, y: 30, width: 76, height: 50, rx: 12 }, tone: 'main' },
    { el: 'rect', p: { x: 42, y: 46, width: 16, height: 11, rx: 3 }, tone: 'accent' },
  ],
  cap: [
    { el: 'path', p: { d: 'M28 46 V64 C28 72 72 72 72 64 V46 Z' }, tone: 'accent' },
    { el: 'path', p: { d: 'M50 20 L92 38 L50 56 L8 38 Z' }, tone: 'main' },
    { el: 'path', p: { d: 'M80 43 V66', fill: 'none', strokeWidth: 4, strokeLinecap: 'round' }, tone: 'accent', stroke: true },
    { el: 'circle', p: { cx: 80, cy: 70, r: 5 }, tone: 'accent' },
  ],
  layers: [
    { el: 'path', p: { d: 'M50 54 L88 66 L50 80 L12 66 Z' }, tone: 'accent' },
    { el: 'path', p: { d: 'M50 38 L88 50 L50 64 L12 50 Z' }, tone: 'main' },
    { el: 'path', p: { d: 'M50 20 L88 33 L50 47 L12 33 Z' }, tone: 'accent' },
  ],
  task: [
    { el: 'rect', p: { x: 20, y: 18, width: 60, height: 66, rx: 12 }, tone: 'main' },
    { el: 'rect', p: { x: 36, y: 12, width: 28, height: 14, rx: 6 }, tone: 'accent' },
    { el: 'path', p: { d: 'M34 52 L46 63 L67 40', fill: 'none', strokeWidth: 8, strokeLinecap: 'round', strokeLinejoin: 'round' }, tone: 'white', stroke: true },
  ],
  house: [
    { el: 'path', p: { d: 'M20 46 V80 H80 V46 L50 24 Z' }, tone: 'main' },
    { el: 'path', p: { d: 'M10 50 L50 18 L90 50', fill: 'none', strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round' }, tone: 'accent', stroke: true },
    { el: 'rect', p: { x: 42, y: 56, width: 16, height: 24, rx: 4 }, tone: 'white' },
  ],
  shield: [
    { el: 'path', p: { d: 'M50 12 L82 24 V48 C82 68 68 80 50 88 C32 80 18 68 18 48 V24 Z' }, tone: 'main' },
    { el: 'path', p: { d: 'M35 50 L46 61 L66 39', fill: 'none', strokeWidth: 8, strokeLinecap: 'round', strokeLinejoin: 'round' }, tone: 'white', stroke: true },
  ],
  gear: [
    { el: 'path', p: { d: gearPath(50, 48, 36, 27, 8) }, tone: 'main' },
    { el: 'circle', p: { cx: 50, cy: 48, r: 12 }, tone: 'accent' },
  ],
  rocket: [
    { el: 'path', p: { d: 'M34 58 L20 70 L24 80 L38 70 Z' }, tone: 'accent' },
    { el: 'path', p: { d: 'M66 58 L80 70 L76 80 L62 70 Z' }, tone: 'accent' },
    { el: 'path', p: { d: 'M50 10 C66 22 70 44 64 72 H36 C30 44 34 22 50 10 Z' }, tone: 'main' },
    { el: 'circle', p: { cx: 50, cy: 38, r: 8 }, tone: 'white' },
    { el: 'path', p: { d: 'M42 76 L50 92 L58 76 Z' }, tone: 'accent' },
  ],
  star: [
    { el: 'path', p: { d: 'M50 12 L61 36 L87 39 L67 57 L73 83 L50 70 L27 83 L33 57 L13 39 L39 36 Z' }, tone: 'main' },
  ],
};

function Part({ part, fill, offset }) {
  const El = part.el;
  const paint = part.stroke ? { stroke: fill, fill: 'none' } : { fill };
  return <El {...part.p} {...paint} transform={offset ? `translate(${offset[0]} ${offset[1]})` : undefined} />;
}

export default function Icon3D({ name, color = 'amber', accent = 'teal', size = 72, float = true, delay = 0 }) {
  const uid = useId().replace(/:/g, '');
  const ref = useRef(null);
  const [mL, mB, mD] = PALETTES[color];
  const [aL, aB, aD] = PALETTES[accent];
  const parts = ICONS[name] || ICONS.star;

  const fills = {
    main: { face: `url(#m${uid})`, side: mD },
    accent: { face: `url(#a${uid})`, side: aD },
    white: { face: '#fffaf0', side: '#c9bfae' },
  };

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-y * 30}deg`);
    el.style.setProperty('--ry', `${x * 30}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <span
      className={`icon3d ${float ? 'icon3d-float' : ''}`}
      style={{ width: size, height: size, animationDelay: `${delay}s` }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden="true"
    >
      <span className="icon3d-inner" ref={ref}>
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <defs>
            <linearGradient id={`m${uid}`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor={mL} />
              <stop offset="0.55" stopColor={mB} />
              <stop offset="1" stopColor={mD} />
            </linearGradient>
            <linearGradient id={`a${uid}`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor={aL} />
              <stop offset="0.6" stopColor={aB} />
              <stop offset="1" stopColor={aD} />
            </linearGradient>
            <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
              <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <filter id={`s${uid}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          <ellipse cx="50" cy="93" rx="30" ry="5" fill="#0d0f1a" opacity="0.28" filter={`url(#s${uid})`} />
          {parts.map((part, i) => (
            <g key={i}>
              <Part part={part} fill={fills[part.tone].side} offset={[1.5, 5]} />
              <Part part={part} fill={fills[part.tone].face} />
              {!part.stroke && part.tone !== 'white' && <Part part={part} fill={`url(#g${uid})`} />}
            </g>
          ))}
        </svg>
      </span>
    </span>
  );
}
