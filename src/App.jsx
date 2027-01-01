import { useEffect } from 'react';
import { Routes, Route, Outlet, useLocation } from 'react-router';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { PAGES } from './pages.js';
import { playKeywordsInView } from './motion.js';
import Keywords from './components/Keywords.jsx';
import Navbar from './components/Navbar.jsx';
import ProfilePhoto from './components/ProfilePhoto.jsx';
import Expertise from './components/Expertise.jsx';
import QualityGate from './components/QualityGate.jsx';
import Timeline from './components/Timeline.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

function BaseLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES.find(({ path }) => path === pathname);
    if (page) document.title = page.title;
  }, [pathname]);

  useEffect(playKeywordsInView, [pathname]);

  return (
    <div style={{ background: 'var(--bg-main)', minHeight: '100vh', transition: 'background-color 0.3s' }}>
      <div className="portfolio-container">
        <Navbar />
        
        {/* Dynamic Multi-Page Header Block featuring your clean components */}
        <header className="responsive-hero" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          gap: '2rem',
          borderBottom: '1px solid var(--border-color)', 
          paddingBottom: '2.5rem', 
          marginBottom: '3rem'
        }}>
          {/* Left Block: Professional Profile Data Text */}
          <div style={{ flex: '2', minWidth: '300px' }}>
            <h1 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>Padmanabha Raju Sagi</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--accent-blue)', fontWeight: '600', margin: '0 0 1rem 0' }}>
              <Keywords>Quality Gates for the Age of AI</Keywords>
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '650px', margin: 0 }}>
              <Keywords>AI makes code cheap to write, so knowing what is safe to ship matters more than ever. I help teams answer that with reliable tests, CI/CD checks and well-run releases, without slowing developers down. I'm an SDET at Superhuman, working with the native Android and iOS teams, and previously led test automation initiatives at Miro.</Keywords> I also made a <a href="https://marketplace.visualstudio.com/items?itemName=Raju.vscode-webdriverio-snippets" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)' }}>WebdriverIO extension for VS Code</a> with 19,000+ installs.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="https://github.com/spnraju" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
              <a className="button" href="https://www.linkedin.com/in/spnraju/" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
              <a className="button" href="mailto:contact@spnraju.dev"><FaEnvelope aria-hidden="true" /> Email</a>
            </div>
          </div>

          {/* Right Block: Standalone Photo Component */}
          <ProfilePhoto />
        </header>

        {/* 2. The active matching page routes inject precisely right here */}
        <main style={{ color: 'var(--text-main)' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Expertise />
      <QualityGate />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<BaseLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
