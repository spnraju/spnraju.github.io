// src/components/Expertise.jsx
import Keywords from './Keywords.jsx';

export default function Expertise() {
  const experiences = [
    {
      title: "QUALITY GATES",
      text: "Every change should earn its way to production, whether a person or an AI wrote it. With over 13 years of experience across enterprise products, I drive end‑to‑end quality strategy across Mobile Apps, Web, UI components, APIs, and data layers. I focus on reliability, observability, and fast feedback loops so teams can ship with confidence."
    },
    {
      title: "AUTOMATION & DEVELOPER EXPERIENCE",
      text: "I want quality checks to feel like a natural part of development, not a chore. I design and evolve test automation platforms with a strong emphasis on scalability, code quality, and reuse. I turn fragmented test efforts into cohesive, standards‑driven frameworks that are easy to use, extend and maintain."
    },
    {
      title: "RELEASES & CI/CD",
      text: "I manage releases and automate the steps around them. I integrate automated quality checks deeply into Azure DevOps and Jenkins, building CI/CD workflows that run fast, stable test suites on every change. I collaborate closely with engineering and DevOps to enforce quality gates, reduce flaky tests, and keep pipelines both reliable and developer‑friendly."
    }
  ];

  return (
    <section>
      <h2>What I do</h2>
      <div className="skills-grid">
        {experiences.map((item, index) => (
          <div key={index} className="skill-card">
            <h3>{item.title}</h3>
            <p><Keywords>{item.text}</Keywords></p>
          </div>
        ))}
      </div>
    </section>
  );
}
