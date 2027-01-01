import Keywords from './Keywords.jsx';

const CHECKS = [
  'Every page works on desktop and mobile, in light and dark themes',
  'No detectable accessibility violations',
  'No broken links',
  'Each page stays under 100 kB compressed, not counting the photo',
  'No known high-severity security issues in the packages it ships'
];

export default function QualityGate() {
  return (
    <section style={{ marginTop: '3rem' }}>
      <h2>This site has a quality gate</h2>
      <p>This site is partly written by AI. Here's what stops it from breaking: if any of these checks fail, it doesn't deploy.</p>
      <ul>
        {CHECKS.map((check) => <li key={check}><Keywords>{check}</Keywords></li>)}
      </ul>
      <p>
        <a href="https://github.com/spnraju/spnraju.github.io/actions/workflows/deploy.yml" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)' }}>See the latest results</a>
        {' or '}
        <a href="https://github.com/spnraju/spnraju.github.io" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)' }}>read the code</a>.
      </p>
    </section>
  );
}
