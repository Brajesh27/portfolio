import { useEffect, useRef, useState } from 'react';
import { testRun } from '../data.js';

// A fake test runner that "tests" the candidate. Click Re-run to play it again.
export default function Terminal() {
  const [typed, setTyped] = useState('');
  const [shown, setShown] = useState(0); // how many result lines are visible
  const [run, setRun] = useState(0);
  const timers = useRef([]);

  const lines = [
    { kind: 'muted', text: `> jest ${testRun.suite}` },
    { kind: 'pass-head', text: testRun.suite },
    ...testRun.checks.map((c) => ({ kind: 'check', text: c })),
    { kind: 'summary', text: '' },
  ];

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (reduce) {
      setTyped(testRun.command);
      setShown(lines.length);
      return;
    }
    setTyped('');
    setShown(0);
    let t = 700;
    [...testRun.command].forEach((_, k) => {
      timers.current.push(setTimeout(() => setTyped(testRun.command.slice(0, k + 1)), t));
      t += 55;
    });
    t += 450;
    lines.forEach((_, k) => {
      timers.current.push(setTimeout(() => setShown(k + 1), t));
      t += k === 0 ? 650 : 330;
    });
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  const done = shown >= lines.length;
  const n = testRun.checks.length;

  return (
    <div className="terminal" role="img" aria-label={`Test run: ${testRun.checks.join(', ')} — all passed`}>
      <div className="term-bar">
        <span className="term-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="term-title">~/sai-brajesh — zsh</span>
        <button className="term-rerun" onClick={() => setRun((r) => r + 1)} disabled={!done}>
          ↻ Re-run
        </button>
      </div>
      <div className="term-body">
        <p>
          <span className="prompt">➜</span> <span className="path">portfolio</span> {typed}
          {!shown && <span className="term-caret" />}
        </p>
        {lines.slice(0, shown).map((l, i) => {
          if (l.kind === 'muted') return <p key={i} className="t-muted">{l.text}</p>;
          if (l.kind === 'pass-head')
            return (
              <p key={i} className="t-head">
                <span className="badge-pass">PASS</span> {l.text}
              </p>
            );
          if (l.kind === 'check')
            return (
              <p key={i} className="t-check">
                <span className="tick">✓</span> {l.text}
              </p>
            );
          return (
            <p key={i} className="t-summary">
              <b>Tests:</b> <span className="t-green">{n} passed</span>, {n} total
              <br />
              <b>Status:</b> ready for review <span className="term-caret" />
            </p>
          );
        })}
      </div>
    </div>
  );
}
