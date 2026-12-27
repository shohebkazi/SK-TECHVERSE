import { useEffect, useState } from 'react';
import './CodeStudio.css';

// Each line of code switches on one part of the live preview when it finishes typing.
const LINES = [
  'const site = create("SK TECHVERSE");',
  'site.add(<Navbar />);',
  'site.heading("Software Company");',
  'site.add(<Button>Start project</Button>);',
  'site.add(<Services web app ai />);',
  'site.deploy(); // live',
];
const TOTAL = LINES.join('').length;
const PATTERN = /("[^"]*"|\/\/.*|\bconst\b|<\/?[A-Z]\w*|\/?>)/g;

const paint = text => text.split(PATTERN).map((part, i) => {
  const kind = part.startsWith('"') ? 'str' : part.startsWith('//') ? 'com' : part === 'const' ? 'key' : /^[</>]/.test(part) ? 'tag' : '';
  return <span key={i} className={kind}>{part}</span>;
});

export default function CodeStudio() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [n, setN] = useState(still ? TOTAL : 0);

  useEffect(() => {
    if (still) return undefined;
    // type one character per tick, hold the finished site, then start again
    const t = setInterval(() => setN(v => (v > TOTAL + 70 ? 0 : v + 1)), 55);
    return () => clearInterval(t);
  }, [still]);

  let left = n;
  let done = 0;
  const typed = LINES.map(line => {
    const part = line.slice(0, Math.max(0, left));
    if (left >= line.length) done += 1;
    left -= line.length;
    return part;
  });
  const on = step => (done >= step ? 'on' : '');

  return (
    <div className="cs" aria-hidden="true">
      <div className="cs-editor">
        <div className="cs-bar"><i /><i /><i /><span>website.jsx</span></div>
        <ol>
          {typed.map((part, i) => (
            <li key={LINES[i]}>{paint(part)}{i === Math.min(done, LINES.length - 1) && <u />}</li>
          ))}
        </ol>
      </div>
      <div className={`cs-site ${on(1)}`}>
        <div className={`cs-nav ${on(2)}`}><b>SK.TECHVERSE</b><em /><em /><em /></div>
        <h4 className={on(3)}>Software Company</h4>
        <span className={`cs-btn ${on(4)}`}>Start project</span>
        <div className={`cs-cards ${on(5)}`}><span>Web</span><span>Apps</span><span>AI</span></div>
        <div className={`cs-live ${on(6)}`}>● Live</div>
      </div>
    </div>
  );
}
