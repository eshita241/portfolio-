import React, { useState } from 'react';

const experience = [
  { company: 'Thermo Fisher Scientific', logo: '/images/thermo-fisher.svg', logoStyle: 'logo-dark', role: 'Software Development Engineer I', date: 'Current', description: 'I’m currently a Software Development Engineer I at Thermo Fisher Scientific. A closer look at my work, responsibilities, and learnings will be added here.' },
  { company: 'Samsung PRISM', logo: '/images/samsung.png', logoStyle: 'logo-light', role: 'Internship', date: 'Jul 2025 – Dec 2025', description: 'A six-month internship with Samsung PRISM, from July to December 2025. Project context, my contribution, and key learnings will be added here.' },
  { company: 'ACM-VIT', logo: '/images/acmf.png', logoStyle: 'logo-dark logo-square', role: 'Member', date: 'Apr 2023 – Oct 2025', description: 'Contributed to the development of Carpoolit and helped organize Gravitas 2023 events, including Hybrid Cryptic Hunt 2.0 and Codex Cryptum.' },
  { company: 'Vinnovate-IT', logo: '/images/viit.png', logoStyle: 'logo-dark', role: 'Member', date: 'May 2023 – Jan 2025', description: 'Worked with the LinkedIn team on posts and communications, contributing to the organization’s online presence alongside technical and management activities.' },
];

function ExperienceCard({ item, index }) {
  const [expanded, setExpanded] = useState(false);
  const descriptionId = `experience-description-${index}`;
  function toggle() {
    setExpanded(!expanded);
  }
  return <div className="experience-entry"><article className="experience-row">
    <span className="experience-dot" aria-hidden="true" />
    <div className="experience-card-top">
    <button className="experience-toggle" type="button" aria-expanded={expanded} aria-controls={descriptionId} onClick={toggle}>{expanded ? 'Show less' : 'Read more'}<span aria-hidden="true">{expanded ? ' −' : ' +'}</span><span className="sr-only"> about {item.company}</span></button>
    </div>
    <div className="experience-card-heading">
      <div className={`experience-logo ${item.logoStyle}`}><img src={item.logo} alt={`${item.company} logo`} loading="lazy" /></div>
      <div className="experience-company"><h3>{item.company}</h3><p className="experience-role">{item.role}</p></div>
    </div>
    <p className="section-copy experience-description" id={descriptionId} hidden={!expanded}>{item.description}</p>
  </article><p className="experience-date experience-timeline-date">{item.date}</p></div>;
}

export default function Organizations() {
  return <section className="page-section" id="experience" aria-labelledby="experience-title"><div className="section-heading"><span className="section-number">03 /</span><h2 id="experience-title">experience</h2><span className="section-line" /><span className="section-index">the journey</span></div><p className="section-intro">Places I’ve learned, collaborated, and built along the way.</p><div className="experience-list">{experience.map((item, index) => <ExperienceCard item={item} index={index} key={item.company} />)}</div></section>;
}
