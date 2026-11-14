import React from 'react';

const projects = [
  { title: 'Carpoolit', category: 'Mobile app', description: 'A campus carpooling app developed with ACM-VIT. More about my contribution coming soon.', href: 'https://github.com/eshita241/carpoolit-app-eshita' },
  { title: 'MP3by4', category: 'Chrome extension', description: 'An audio-focused Chrome extension. More about the project coming soon.', href: 'https://github.com/eshita241/mp3by4' },
];

export default function ProjectSection() {
  return <section className="page-section" id="projects" aria-labelledby="projects-title"><div className="section-heading"><span className="section-number">04 /</span><h2 id="projects-title">selected work</h2><span className="section-line" /><span className="section-index">built & explored</span></div><p className="section-intro">A few things I’ve built and explored.</p><div className="project-grid">{projects.map((project, index) => <article className={'project-card project-card-' + (index + 1)} key={project.title}><div className="project-card-content"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><a className="intro-link" href={project.href} target="_blank" rel="noopener noreferrer">View project <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></div>{index === 0 ? <div className="project-image"><img src="/images/carpool-play.webp" alt="Carpool app screen from its Google Play listing" /></div> : <div className="audio-art" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>}</article>)}</div></section>;
}
