import React from 'react';
import { FiBriefcase } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const employers = [
  {
    company: 'Thermo Fisher Scientific',
    logo: 'thermo-fisher-scientific.png',
    color: 'sage',
    roles: [
      {
        title: 'Software Development Engineer I (SDE I)',
        dates: 'June 2026 – Present',
        highlights: [
          'Led requirements and solution design for a microservice from discovery through approval.',
          'Designed separate Kubernetes pods for Temporal workflow orchestration and activity execution, and helped integrate LangChain Deep Agents into a code generation pipeline.',
          'Designed and implemented a Neo4j graph schema for product context, defining entity types and their relationships.',
          'Helped shorten the software delivery cycle by roughly 33% through specification-driven development.',
        ],
      },
      {
        title: 'Software Engineer Intern',
        dates: 'January 2026 – June 2026',
        highlights: [
          'Diagnosed production incidents and performance bottlenecks and helped implement fixes that reduced repeat incidents.',
          'Built workflow automation and configurable notifications that reduced manual engineering effort by at least 40%.',
        ],
      },
    ],
  },
  {
    company: 'Samsung R&D Institute India (Samsung PRISM)',
    logo: 'samsung-research.png',
    color: 'clay',
    roles: [
      {
        title: 'Research Intern',
        dates: 'July 2025 – December 2025',
        highlights: [
          'Built and tuned data processing and inference pipelines for Indian-English named entity recognition.',
          'Worked with 300,000+ records and achieved 95%+ accuracy on category extraction with a model under 20 MB.',
        ],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="page-section">
      <SectionHeading id="experience-title" icon={FiBriefcase} title="Experience" />
      <div className="experience-grid">
        {employers.map(({ company, logo, color, roles }) => (
          <article className={`experience-card ${color}`} key={company}>
            <div className="experience-landscape" aria-hidden="true"><i /><i /><i /></div>
            <div className="experience-copy">
              <img src={`${process.env.PUBLIC_URL}/images/${logo}`} alt="" className="experience-logo" loading="lazy" />
              <h3>{company}</h3>
              {roles.map(({ title, dates, highlights }) => (
                <div className="experience-position" key={title}>
                  <h4>{title}</h4>
                  <p className="experience-role">{dates}</p>
                  <ul>
                    {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
