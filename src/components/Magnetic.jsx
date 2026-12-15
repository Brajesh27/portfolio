import { useRef } from 'react';

// Pulls its child gently toward the cursor.
export default function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * strength;
    const y = (e.clientY - r.top - r.height / 2) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    ref.current.style.transform = '';
  };
  return (
    <span className="magnetic" ref={ref} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}
