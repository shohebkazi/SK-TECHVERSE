import { useState, useEffect } from 'react';
import { FiArrowRight, FiCpu, FiCode, FiBox, FiPenTool, FiZap } from 'react-icons/fi';
import { resolveImageUrl } from '../utils/image';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const FILE_BASE = API.replace('/api', '');

const SERVE = [
  [FiCpu, 'AI & Intelligent Solutions', 'Smart, scalable, future-ready.'],
  [FiCode, 'Website & Web App Development', 'Modern, fast, reliable.'],
  [FiBox, 'Custom Software Engineering', 'Built for your unique needs.'],
  [FiPenTool, 'UI/UX & Digital Experiences', 'Design that connects.'],
  [FiZap, 'Automation & Integrations', 'Work smarter, not harder.'],
];
const STEPS = [['Discover','Understand your needs'],['Define','Plan the strategy'],['Design','Craft the experience'],['Develop','Bring ideas to life'],['Deliver','Launch and support']];
const STATS = [['150+','Projects delivered'],['80+','Happy clients'],['3+','Years of innovation']];

// Original line art for the hero and about panels.
const Prism = () => (
  <svg className="nx-prism" viewBox="0 0 500 420" aria-hidden="true">
    <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6ea8ff"/><stop offset="0.5" stopColor="#1649b8"/><stop offset="1" stopColor="#050b1c"/></linearGradient></defs>
    <circle cx="300" cy="200" r="170" fill="none" stroke="#1d5cff" strokeOpacity="0.35" />
    <path d="M250 30 460 370H40Z M250 150 150 310h200Z" fill="url(#g1)" fillRule="evenodd" stroke="#8dbbff" strokeWidth="1.5"/>
    <path d="M250 30 250 150 150 310 40 370Z" fill="#0a1a44" fillOpacity="0.7" stroke="#4f8dff"/>
    <path d="M350 310 460 370" stroke="#cfe0ff" strokeWidth="2"/>
  </svg>
);
const Tower = () => (
  <svg className="nx-tower" viewBox="0 0 500 320" aria-hidden="true">
    <path d="M60 320V110L270 40v280Z" fill="#0c1f4a"/><path d="M270 40 450 120v200H270Z" fill="#07122e"/>
    {[0,1,2,3,4,5].map(i => <path key={i} d={`M60 ${140+i*32} 270 ${80+i*42} 450 ${148+i*30}`} fill="none" stroke="#3d7dff" strokeOpacity="0.55"/>)}
    <text x="78" y="128" transform="rotate(-18 78 128)" fill="#fff" fontSize="22" fontWeight="700">SK.TECHVERSE</text>
  </svg>
);

export default function HomePage({ setPage }) {
  const [projects, setProjects] = useState([]);
  const [projLoading, setProjLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/projects?limit=12`)
      .then(r => r.json())
      .then(data => setProjects((data.projects || data || []).slice(0, 12)))
      .catch(() => {})
      .finally(() => setProjLoading(false));
  }, []);

  // Track viewport width so the featured-project carousel can switch to
  // square cards on mobile without ever touching the page's scroll position.

  const More = ({ to, children }) => <button className="nx-link" onClick={() => setPage(to)}>{children} <FiArrowRight /></button>;

  return (
    <div className="nx">
      <section className="nx-hero">
        <div className="nx-wrap">
          <Prism />
          <span className="nx-tag">Innovation studio</span>
          <h1>Technology,<em>with intention.</em></h1>
          <p>We design, engineer and build digital experiences that move your business forward.</p>
          <div className="nx-actions">
            <button className="nx-btn" onClick={() => setPage('projects')}>Explore our work <FiArrowRight /></button>
            <More to="about">About us</More>
          </div>
        </div>
      </section>

      <section className="nx-wrap nx-about">
        <div>
          <span className="nx-tag">About us</span>
          <h2>Good technology solves problems. <em>Great technology changes possibilities.</em></h2>
          <p>SK TECHVERSE is a technology studio building everything from AI-powered products to scalable web platforms.</p>
          <More to="about">Learn more</More>
        </div>
        <Tower />
        <ul className="nx-stats">{STATS.map(([n, l]) => <li key={l}><b>{n}</b><span>{l}</span></li>)}</ul>
      </section>

      <section className="nx-wrap">
        <div className="nx-head"><div><span className="nx-tag">Our services</span><h2>What we <em>do.</em></h2></div><More to="services">View all services</More></div>
        <div className="nx-cards">
          {SERVE.map(([Icon, title, text]) => (
            <button key={title} className="nx-card" onClick={() => setPage('services')}><Icon /><b>{title}</b><span>{text}</span></button>
          ))}
        </div>
      </section>

      <section className="nx-wrap nx-work">
        <div><span className="nx-tag">Our work</span><h2>Selected <em>Projects.</em></h2><p>A showcase of our creativity, technical expertise and impact.</p><More to="projects">View all projects</More></div>
        <div className="nx-projects">
          {projects.slice(0, 3).map(p => (
            <button key={p._id} className="nx-project" onClick={() => setPage('projectDetail', p._id)}>
              {p.image && <img src={resolveImageUrl(p.image, FILE_BASE)} alt="" />}
              <b>{p.title}</b><span>{p.category}</span>
            </button>
          ))}
          {!projects.length && <p>Projects will appear here once they are added from the admin panel.</p>}
        </div>
      </section>

      <section className="nx-wrap nx-process">
        <div><span className="nx-tag">Our approach</span><h2>How we <em>work.</em></h2></div>
        <ol>{STEPS.map(([t, d], i) => <li key={t}><i>0{i + 1}</i><b>{t}</b><span>{d}</span></li>)}</ol>
      </section>

      <section className="nx-wrap">
        <div className="nx-cta">
          <div><h3>Let’s create something meaningful together.</h3><p>Have a project in mind? We’d love to hear from you.</p></div>
          <button className="nx-btn" onClick={() => setPage('contact')}>Get in touch <FiArrowRight /></button>
        </div>
      </section>
    </div>
  );
}
