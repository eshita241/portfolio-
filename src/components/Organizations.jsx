import React from 'react';
import { FiBriefcase } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const experience = [
  {
    company: 'Thermo Fisher Scientific',
    role: 'Software Development Engineer I',
    date: 'Present',
    description: 'I joined as an intern and helped design, validate, and deploy internal cloud tools.',
    color: 'sage',
  },
  {
    company: 'Samsung PRISM',
    role: 'Research Intern',
    date: 'Jul–Dec 2025',
    description: 'I automated data preparation and validation for over 300,000 records, improving model iteration efficiency by 40%.',
    color: 'clay',
  },
  {
    company: 'ACM-VIT',
    role: 'Member',
    date: 'Apr 2023–Oct 2025',
    description: 'I contributed to Carpoolit and helped organize two Gravitas 2023 events, Hybrid Cryptic Hunt 2.0 and Codex Cryptum.',
    color: 'sage',
  },
  {
    company: 'Vinnovate-IT',
    role: 'Member',
    date: 'May 2023–Jan 2025',
    description: 'I wrote and coordinated LinkedIn posts with the club’s communications team.',
    color: 'clay',
  },
];

function ExperienceCard({ item }) {
  return (
    <article className={`experience-card ${item.color}`}>
      <div className="experience-landscape" aria-hidden="true"><i /><i /><i /></div>
      <div className="experience-copy">
        <h3>{item.company}</h3>
        <p className="experience-role">{item.role} · {item.date}</p>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

export default function Organizations() {
  return (
    <section className="page-section" id="experience" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" icon={FiBriefcase} title="Experience">
        My current role, internship, and campus teams.
      </SectionHeading>
      <div className="experience-grid">
        {experience.slice(0, 2).map(item => <ExperienceCard key={item.company} item={item} />)}
      </div>
      <details className="campus-experience">
        <summary>Campus experience</summary>
        <div className="experience-grid">
          {experience.slice(2).map(item => <ExperienceCard key={item.company} item={item} />)}
        </div>
      </details>
    </section>
  );
}
