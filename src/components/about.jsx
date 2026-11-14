import React from 'react';

const skills = ['React', 'Next.js', 'React Native', 'JavaScript', 'Python', 'Java', 'C / C++', 'SQL', 'Tailwind CSS'];

export default function About() {
  return <section className="page-section about-grid" id="about" aria-labelledby="about-title">
    <div className="about-column"><p className="section-number">01 /</p><h2 id="about-title">about</h2><p className="about-lead">I build software, explore new ideas, and enjoy turning curious questions into useful things.</p><p className="section-copy">I’m an Information Technology graduate from VIT, class of 2026. I’m drawn to the space where technology meets people: understanding a problem, exploring possibilities, and making thoughtful ideas work in practice.</p><p className="small-note">B.Tech, Information Technology · VIT · 2022–2026</p></div>
    <div className="capabilities-column"><p className="section-number">02 /</p><h2>capabilities</h2><p className="section-copy">A toolkit for building, learning, and bringing ideas to life.</p><ul className="skill-list">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul><p className="small-note">AWS Certified Solutions Architect – Associate</p></div>
  </section>;
}
