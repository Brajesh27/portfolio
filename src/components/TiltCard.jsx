import { useRef } from 'react';

// Card that tilts in 3D toward the cursor and shows a moving spotlight.
export default function TiltCard({ as: Tag = 'article', className = '', style, children }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--tx', `${(0.5 - y) * 8}deg`);
    el.style.setProperty('--ty', `${(x - 0.5) * 8}deg`);
  };
  const leave = () => {
    ref.current.style.setProperty('--tx', '0deg');
    ref.current.style.setProperty('--ty', '0deg');
  };
  return (
    <Tag ref={ref} className={`tilt ${className}`} style={style} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </Tag>
  );
}
