import { useState, useEffect } from 'react';
import BrandPanel from '../components/BrandPanel';
import LogoLoop from '../components/LogoLoop';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiTypescript, SiJavascript, SiPython, SiTailwindcss, SiDocker, SiFlutter } from 'react-icons/si';
import AccordionGallery from '../components/AccordionGallery';
import FlowingMenu from '../components/FlowingMenu';
import Showcase from '../components/Showcase';
import TearTicket from '../components/TearTicket';
import CodeStudio from '../components/CodeStudio';
import { FiArrowRight } from 'react-icons/fi';
import { resolveImageUrl } from '../utils/image';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const FILE_BASE = API.replace('/api', '');

const GALLERY = [
  ['ai', 'AI Solutions'],
  ['web', 'Web Development'],
  ['soft', 'Custom Software'],
  ['ux', 'UI/UX Design'],
  ['auto', 'Automation'],
].map(([file, label]) => ({ image: `/assets/gallery/${file}.svg`, label }));
const MENU = [
  { page: 'services', text: 'Services', image: '/assets/gallery/soft.svg' },
  { page: 'projects', text: 'Projects', image: '/assets/gallery/web.svg' },
  { page: 'pricing', text: 'Pricing', image: '/assets/gallery/auto.svg' },
  { page: 'contact', text: 'Contact', marquee: 'Let’s talk', image: '/assets/gallery/ai.svg' },
];
const STEPS = [['Discover','Understand your needs'],['Define','Plan the strategy'],['Design','Craft the experience'],['Develop','Bring ideas to life'],['Deliver','Launch and support']];
const STATS = [['150+','Projects delivered'],['80+','Happy clients'],['3+','Years of innovation']];

const TECH = [
  { node: <SiReact />, title: 'React', hoverColor: '#61dafb' },
  { node: <SiNodedotjs />, title: 'Node.js', hoverColor: '#83cd29' },
  { node: <SiMongodb />, title: 'MongoDB', hoverColor: '#47a248' },
  { node: <SiExpress />, title: 'Express', hoverColor: '#ffffff' },
  { node: <SiTypescript />, title: 'TypeScript', hoverColor: '#3178c6' },
  { node: <SiJavascript />, title: 'JavaScript', hoverColor: '#f7df1e' },
  { node: <SiPython />, title: 'Python', hoverColor: '#6ea8ff' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', hoverColor: '#38bdf8' },
  { node: <SiDocker />, title: 'Docker', hoverColor: '#2496ed' },
  { node: <SiFlutter />, title: 'Flutter', hoverColor: '#54c5f8' },
];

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
          <span className="nx-tag">Software development company</span>
          <h1>Technology,<em>with intention.</em></h1>
          <p>We design, engineer and build digital experiences that move your business forward.</p>
          <div className="nx-actions">
            <button className="nx-btn" onClick={() => setPage('projects')}>Explore our work <FiArrowRight /></button>
            <More to="about">About us</More>
          </div>
          <CodeStudio />
        </div>
      </section>

      <Showcase setPage={setPage} />

      <section className="nx-tech">
        <span>Technologies we build with</span>
        <LogoLoop logos={TECH} speed={60} logoHeight={34} gap={64} labels="inline" muted={0.35} scaleOnHover ariaLabel="Technologies we build with" />
      </section>

      <section className="nx-wrap nx-about">
        <div>
          <span className="nx-tag">About us</span>
          <h2>Good technology solves problems. <em>Great technology changes possibilities.</em></h2>
          <p>SK TECHVERSE is a technology studio building everything from AI-powered products to scalable web platforms.</p>
          <More to="about">Learn more</More>
        </div>
        <BrandPanel />
        <ul className="nx-stats">{STATS.map(([n, l]) => <li key={l}><b>{n}</b><span>{l}</span></li>)}</ul>
      </section>

      <section className="nx-wrap">
        <div className="nx-head"><div><span className="nx-tag">Our services</span><h2>What we <em>do.</em></h2></div><More to="services">View all services</More></div>
        <div className="mo-grid">
          {GALLERY.map(g => (
            <button key={g.label} onClick={() => setPage('services')}><img src={g.image} alt="" /><b>{g.label}</b></button>
          ))}
        </div>
        <AccordionGallery items={GALLERY} height={440} defaultIndex={1} expandRatio={0.46} accentColor="#2F7BFF" overlayColor="#030817" />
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

      <section className="nx-wrap nx-ticket">
        <div>
          <span className="nx-tag">Free consultation</span>
          <h2>Tear the ticket. <em>Start your project.</em></h2>
          <p>Pull the stub off the ticket to open our contact page and book a free 30-minute AI readiness consultation.</p>
        </div>
        <TearTicket
          width={460}
          height={250}
          stubSize={150}
          background="#0c1a42"
          color="#ffffff"
          ariaLabel="Tear off the stub to open the contact page"
          onTear={() => setPage('contact')}
          stub={
            <div className="tk-stub">
              <img src="/assets/sk-emblem.png" alt="" />
              <b>Tear here</b>
              <span>Drag the stub →</span>
            </div>
          }
        >
          <div className="tk-body">
            <small>SK TECHVERSE</small>
            <h3>Admit one idea</h3>
            <p>Free 30-minute AI readiness consultation</p>
          </div>
        </TearTicket>
      </section>

      <section className="nx-wrap">
        <div className="nx-menu">
          <div className="mo-menu">
            {MENU.map(m => (
              <button key={m.page} onClick={() => setPage(m.page)}><b>{m.text}</b><span>Open →</span></button>
            ))}
          </div>
          <FlowingMenu
            items={MENU}
            onItemClick={item => setPage(item.page)}
            ariaLabel="Explore SK TECHVERSE"
            textColor="#ffffff"
            bgColor="#030817"
            marqueeBgColor="#2F7BFF"
            marqueeTextColor="#ffffff"
            borderColor="#172754"
            showIndex
            showArrow
          />
        </div>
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
