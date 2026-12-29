import React, { useRef } from 'react';
import { FiBriefcase } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import useScrollUpdate, { clampProgress, easeProgress } from './useScrollUpdate';

const employers = [
  {
    company: 'Thermo Fisher Scientific',
    logo: 'thermo-fisher-scientific.png',
    roles: [
      {
        id: 'thermo-sde',
        milestone: 'SDE I',
        started: 'Jun 2026',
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
        id: 'thermo-intern',
        milestone: 'Software intern',
        started: 'Jan 2026',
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
    roles: [
      {
        id: 'samsung-research',
        milestone: 'Research intern',
        started: 'Jul 2025',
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

const milestones = employers.flatMap(({ roles }) => roles);

function updateExperienceRoute(route, reducedMotion) {
  const stops = [...route.querySelectorAll('.experience-position')].map((position) => position.getBoundingClientRect().top);
  const scrollPoint = window.innerHeight * .62;
  let reached = stops.length - 1;

  if (!reducedMotion) {
    for (let index = 1; index < stops.length; index += 1) {
      const to = stops[index];
      if (scrollPoint < to) {
        const from = stops[index - 1];
        const progress = clampProgress((scrollPoint - from) / Math.max(1, to - from));
        reached = index - 1 + easeProgress(progress);
        break;
      }
    }
  }

  route.style.setProperty('--rail-progress', `${100 * reached / (stops.length - 1)}%`);
}

export default function Experience() {
  const routeRef = useRef(null);
  useScrollUpdate(routeRef, updateExperienceRoute);

  return (
    <section id="experience" aria-labelledby="experience-title" className="page-section">
      <SectionHeading id="experience-title" icon={FiBriefcase} title="Experience" />
      <div className="experience-route" ref={routeRef}>
        <nav className="experience-timeline" aria-label="Experience timeline" style={{ '--milestone-count': milestones.length }}>
          <span className="experience-rail" aria-hidden="true"><span /></span>
          <ol>
            {milestones.map(({ id, milestone, started }) => (
              <li key={id}><a href={`#${id}`}><span>{started}</span>{milestone}</a></li>
            ))}
          </ol>
        </nav>
        {employers.map(({ company, logo, roles }) => (
          <article className="experience-card" key={company}>
            <header className="experience-employer">
              <img src={`${process.env.PUBLIC_URL}/images/${logo}`} alt="" className="experience-logo" loading="lazy" />
              <h3>{company}</h3>
            </header>
            <div className="experience-copy">
              {roles.map(({ id, title, dates, highlights }) => (
                <div className="experience-position" id={id} key={id}>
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
