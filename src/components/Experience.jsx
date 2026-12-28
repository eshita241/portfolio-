import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

const employers = [
  {
    company: 'Thermo Fisher Scientific',
    logo: '/images/thermo-fisher-scientific.png',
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
    logo: '/images/samsung-research.png',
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
    <section id="experience" aria-labelledby="experience-title" className="flex scroll-mt-24 flex-col items-center justify-center px-2 py-20 text-white">
      <h2 id="experience-title" className="mt-10 text-center font-sans text-4xl/tight font-bold sm:mb-[3.4rem] sm:text-5xl/tight lg:text-6xl/tight">Experience</h2>
      <VerticalTimeline>
        {employers.map(({ company, logo, roles }) => (
          <VerticalTimelineElement
            key={company}
            contentStyle={{ background: '#0d1117', boxShadow: 'none', border: '4px dashed darkgreen' }}
            contentArrowStyle={{ borderRightColor: 'darkgreen' }}
            dateClassName="!hidden"
            iconStyle={{ boxShadow: 'none' }}
            icon={
              <span className="absolute left-1/2 top-1/2 flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-green min-[1170px]:h-14 min-[1170px]:w-28 min-[1170px]:rounded-md min-[1170px]:bg-white min-[1170px]:p-2">
                <img src={logo} alt="" className="hidden max-h-full w-full object-contain min-[1170px]:block" />
              </span>
            }
          >
            <article>
              <img src={logo} alt="" className="mb-4 h-12 w-32 rounded-md bg-white p-2 object-contain min-[1170px]:hidden" />
              <h3 className="text-lg font-semibold text-green">{company}</h3>
              <div className="mt-4 divide-y divide-grey">
                {roles.map(({ title, dates, highlights }) => (
                  <div key={title} className="py-4 first:pt-0 last:pb-0">
                    <h4 className="font-semibold text-white">{title}</h4>
                    <div className="mt-1 text-sm text-text2">{dates}</div>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text2 sm:text-base">
                      {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
    </section>
  );
}
