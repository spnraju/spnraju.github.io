const EFFECTS = [
  ['gate', 'quality gates?'],
  ['flaky', 'flaky tests'],
  ['pass', 'reliable tests|quality checks|test automation'],
  ['e2e', 'end[-‑]to[-‑]end'],
  ['integration', 'integration testing'],
  ['pipeline', 'CI/CD|CI runs|pipelines'],
  ['feedback', 'feedback loops'],
  ['api', 'APIs'],
  ['resize', 'mobile apps|Android and iOS|desktop and mobile|100 kB compressed'],
  ['scan', 'observability|traces|security issues'],
  ['theme', 'light and dark themes'],
  ['focus', 'accessibility'],
  ['link', 'broken links'],
  ['release', 'releases'],
].map(([effect, words]) => [effect, new RegExp(`^(?:${words})$`, 'i'), words]);

const ANY_KEYWORD = new RegExp(`\\b(${EFFECTS.map(([, , words]) => words).join('|')})\\b`, 'i');

export default function Keywords({ children }) {
  // Splitting on a capturing group puts the keywords at the odd positions.
  return children.split(ANY_KEYWORD).map((part, index) => {
    if (index % 2 === 0) return part;
    const [effect] = EFFECTS.find(([, pattern]) => pattern.test(part));
    return <span key={index} className={`kw kw-${effect}`}>{part}</span>;
  });
}
