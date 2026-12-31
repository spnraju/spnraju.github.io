// src/components/Projects.jsx
import { useState } from 'react';

// Static rather than fetched, so the page never depends on GitHub API rate limits.
const PROJECTS = [
  {
    name: "vscode-webdriverio-snippets",
    framework: "WebdriverIO",
    tag: "VS Code extension",
    description: "WebdriverIO code snippets for Visual Studio Code."
  },
  {
    name: "vscode-nightwatchjs-snippets",
    framework: "NightwatchJS",
    tag: "VS Code extension",
    description: "NightwatchJS code snippets for Visual Studio Code."
  },
  {
    name: "demo-playwright-typescript",
    framework: "Playwright",
    tag: "TypeScript",
    description: "Boilerplate for Playwright using TypeScript."
  },
  {
    name: "demo-playwright-tests",
    framework: "Playwright",
    tag: "JavaScript",
    description: "Boilerplate for Playwright using JavaScript."
  },
  {
    name: "demo-playwright-cucumberjs",
    framework: "Playwright",
    tag: "JavaScript",
    description: "Boilerplate for Playwright with CucumberJS."
  },
  {
    name: "demo-webdriverio-typescript",
    framework: "WebdriverIO",
    tag: "TypeScript",
    description: "Boilerplate for WebdriverIO using TypeScript."
  },
  {
    name: "demo-webdriverio-mochajs",
    framework: "WebdriverIO",
    tag: "JavaScript",
    description: "Boilerplate for WebdriverIO with MochaJS."
  },
  {
    name: "demo-webdriverio-cucumberjs",
    framework: "WebdriverIO",
    tag: "JavaScript",
    description: "Boilerplate for WebdriverIO with CucumberJS."
  },
  {
    name: "demo-nightwatchjs-tests",
    framework: "NightwatchJS",
    tag: "JavaScript",
    description: "Boilerplate for NightwatchJS."
  },
  {
    name: "demo-nightwatchjs-selenium",
    framework: "NightwatchJS",
    tag: "JavaScript",
    description: "Boilerplate for NightwatchJS with Selenium Server."
  },
  {
    name: "demo-cypress-tests",
    framework: "Cypress",
    tag: "JavaScript",
    description: "Boilerplate for Cypress."
  }
];

const FRAMEWORKS = ['All', ...new Set(PROJECTS.map((project) => project.framework))];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter((project) => project.framework === activeFilter);

  return (
    <section className="projects-section" style={{ marginTop: '3rem' }}>
      <h2>My Projects & Frameworks ({visibleProjects.length})</h2>
      
      {/* Filter Buttons */}
      <div className="filter-buttons" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {FRAMEWORKS.map((framework) => (
          <button 
            key={framework}
            onClick={() => setActiveFilter(framework)}
            style={{
              padding: '0.5rem 1rem',
              background: activeFilter === framework ? 'var(--accent-blue)' : 'var(--bg-card)',
              color: activeFilter === framework ? 'var(--bg-main)' : 'var(--text-main)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {framework}
          </button>
        ))}
      </div>

      {/* Grid Block */}
      <div className="skills-grid">
        {visibleProjects.map((project) => (
          <div key={project.name} className="skill-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', background: 'var(--border-color)', color: 'var(--text-main)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' }}>
                {project.tag}
              </span>
            </div>
            <h3 style={{ marginTop: '0.8rem' }}>
              <a href={`https://github.com/spnraju/${project.name}`} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>
                {project.name}
              </a>
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
