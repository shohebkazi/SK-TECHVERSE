import { useEffect, useState } from 'react';
import { FiMonitor, FiSmartphone, FiGrid, FiCpu, FiBookOpen, FiCheck, FiArrowRight } from 'react-icons/fi';
import './Showcase.css';

const WORK = [
  { id: 'web', tab: 'Websites', icon: FiMonitor, title: 'Websites that bring you enquiries',
    text: 'Business websites and online stores that look right on phones and laptops.',
    get: ['Company and portfolio websites', 'Online stores with payments', 'Admin panel to update content'] },
  { id: 'app', tab: 'Mobile apps', icon: FiSmartphone, title: 'Apps your customers can carry',
    text: 'Android and cross-platform apps for bookings, orders and daily business.',
    get: ['Booking and ordering apps', 'Login and notifications', 'Connected to your website data'] },
  { id: 'erp', tab: 'Business software', icon: FiGrid, title: 'Run your whole business in one place',
    text: 'ERP, billing and inventory systems shaped around how you already work.',
    get: ['GST billing and invoices', 'Stock and staff management', 'Reports and dashboards'] },
  { id: 'ai', tab: 'AI solutions', icon: FiCpu, title: 'Let software do the repetitive work',
    text: 'Chatbots, predictions and automation added where they save you time.',
    get: ['Customer support chatbots', 'Sales and demand prediction', 'Document and data automation'] },
  { id: 'college', tab: 'College projects', icon: FiBookOpen, title: 'Projects students can explain',
    text: 'Academic projects with source code and the material needed to present them.',
    get: ['Complete source code', 'Documentation and PPT', 'Setup guidance'] },
];

// Small drawn previews, so each kind of work can be understood at a glance.
const box = (cls, i, child) => <span key={cls + i} className={cls} style={{ '--i': i }}>{child}</span>;
const PREVIEW = {
  web: () => <div className="sc-web">{box('nav', 0)}{box('banner', 1, 'Your Business')}{box('btn', 2, 'Contact us')}{[3, 4, 5].map(i => box('card', i))}</div>,
  app: () => <div className="sc-phone">{box('head', 0, 'My Orders')}{['Order placed', 'Packed', 'On the way'].map((t, i) => box('row', i + 1, t))}{box('btn', 4, 'Order again')}</div>,
  erp: () => <div className="sc-erp">{['Billing', 'Stock', 'Staff'].map((t, i) => box('stat', i, t))}<div className="bars">{[45, 70, 55, 85, 65, 95].map((h, i) => <span key={h} style={{ '--i': i + 3, height: `${h}%` }} />)}</div></div>,
  ai: () => <div className="sc-ai">{box('me', 0, 'Is my order shipped?')}{box('bot', 2, 'Yes, it left our store today.')}{box('me', 4, 'Thanks!')}{box('bot', 6, 'Happy to help.')}</div>,
  college: () => <div className="sc-files">{['Source code', 'Project report', 'Presentation', 'Setup guide'].map((t, i) => box('file', i, <><FiCheck /> {t}</>))}</div>,
};

export default function Showcase({ setPage }) {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!auto || hover) return undefined;
    const t = setTimeout(() => setAt(v => (v + 1) % WORK.length), 5000);
    return () => clearTimeout(t);
  }, [at, auto, hover]);

  const item = WORK[at];
  const Preview = PREVIEW[item.id];

  return (
    <section className="sc" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="sc-wrap">
        <h2>Tell us your idea. <em>We build it.</em></h2>
        <p className="sc-sub">Choose what you need and see what you get.</p>

        <div className="sc-tabs">
          {WORK.map((w, i) => (
            <button key={w.id} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setAuto(false); }}>
              <w.icon /><span>{w.tab}</span>
              {i === at && auto && <i key={at} style={{ animationPlayState: hover ? 'paused' : 'running' }} />}
            </button>
          ))}
        </div>

        <div className="sc-panel" key={item.id}>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <ul>{item.get.map((g, i) => <li key={g} style={{ '--i': i }}><FiCheck />{g}</li>)}</ul>
            <button type="button" className="sc-cta" onClick={() => setPage('order')}>Get this built <FiArrowRight /></button>
          </div>
          <div className="sc-stage" aria-hidden="true"><Preview /></div>
        </div>

        <ol className="sc-flow">
          {['You share the idea', 'We plan and design', 'We build and test', 'You launch with support'].map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}
        </ol>
      </div>
    </section>
  );
}
