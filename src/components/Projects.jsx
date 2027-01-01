import Keywords from './Keywords.jsx';

const PROJECTS = [
  {
    name: 'WebdriverIO snippets for VS Code',
    tag: 'VS Code extension',
    highlight: '19,000+ installs',
    description: 'Type "wd" to get WebdriverIO commands and assertions without leaving the editor.',
    links: [
      { label: 'Marketplace', url: 'https://marketplace.visualstudio.com/items?itemName=Raju.vscode-webdriverio-snippets' },
      { label: 'Source', url: 'https://github.com/spnraju/vscode-webdriverio-snippets' }
    ]
  },
  {
    name: 'Playwright starter',
    tag: 'TypeScript',
    description: 'Page objects, traces on retry, and CI runs in Chromium, Firefox and WebKit.',
    links: [{ label: 'Source', url: 'https://github.com/spnraju/demo-playwright-typescript' }]
  },
  {
    name: 'WebdriverIO starter',
    tag: 'TypeScript',
    description: 'Page objects, with CI runs in Chrome and Firefox.',
    links: [{ label: 'Source', url: 'https://github.com/spnraju/demo-webdriverio-typescript' }]
  }
];

export default function Projects() {
  return (
    <section className="projects-section" style={{ marginTop: '3rem' }}>
      <h2>Projects</h2>

      <div className="skills-grid">
        {PROJECTS.map((project) => (
          <div key={project.name} className="skill-card">
            <span style={{ fontSize: '0.75rem', background: 'var(--border-color)', color: 'var(--text-main)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' }}>
              {project.tag}
            </span>
            <h3 style={{ margin: '0.8rem 0 0 0' }}>{project.name}</h3>
            {project.highlight && (
              <p style={{ color: 'var(--accent-blue)', fontWeight: 'bold', margin: '0.5rem 0 0 0' }}>{project.highlight}</p>
            )}
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem 0' }}>
              <Keywords>{project.description}</Keywords>
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {project.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer" aria-label={`${link.label}: ${project.name}`} style={{ color: 'var(--accent-blue)', fontWeight: '600' }}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '2rem' }}>
        <a href="https://github.com/spnraju?tab=repositories" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)' }}>
          More projects on GitHub
        </a>
      </p>
    </section>
  );
}
