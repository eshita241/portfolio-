import React from 'react';
import { FiArrowUpRight, FiFolder, FiMapPin, FiPlay } from 'react-icons/fi';
import { LuLeaf } from 'react-icons/lu';
import SectionHeading from './SectionHeading';

const carpoolit = {
  title: 'Carpoolit',
  description: 'An ACM-VIT app that helps students find and share rides to and from campus.',
  href: 'https://github.com/eshita241/carpoolit-app-eshita',
};

const mp3by4 = {
  title: 'MP3by4',
  description: 'A text-to-video project that uses Python and OpenCV to render clips in parallel.',
  href: 'https://github.com/eshita241/mp3by4',
};

const waveform = [18, 26, 33, 48, 70, 40, 79, 100, 64, 42, 28, 52, 87, 58, 33, 54, 71, 42, 30, 58, 31, 33, 20];

function ProjectLink({ project, children }) {
  return (
    <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
      {children} <FiArrowUpRight aria-hidden="true" />
      <span className="sr-only"> ({project.title} on GitHub, opens in a new tab)</span>
    </a>
  );
}

export function FeaturedWork() {
  return (
    <section className="featured-section" aria-labelledby="featured-title">
      <div className="featured-work">
        <div className="featured-heading">
          <h2 id="featured-title">Featured work</h2>
          <ProjectLink project={carpoolit}>Explore Carpoolit</ProjectLink>
        </div>
        <div className="featured-stage">
          <div className="app-preview">
            <div className="app-preview-header">
              <span className="app-brand"><LuLeaf aria-hidden="true" /> Carpoolit</span>
              <span className="app-preview-type">Campus ride sharing</span>
            </div>
            <div className="app-preview-body">
              <p className="app-preview-title">Shared rides<br />for everyday<br /><em>commutes</em></p>
              <div className="ride-preview" aria-hidden="true">
                <span><FiMapPin /> From</span>
                <span><FiMapPin /> To</span>
                <strong>Find a ride <FiArrowUpRight /></strong>
              </div>
            </div>
          </div>
          <div className="featured-scenery" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function AudioPreview() {
  return (
    <div className="audio-preview" aria-hidden="true">
      <div className="audio-wave">
        {waveform.map((height, index) => <i key={index} style={{ '--bar-height': `${height}%` }} />)}
      </div>
      <div className="audio-controls"><span><FiPlay /></span><i /></div>
    </div>
  );
}

function ProjectCard({ project, className, children }) {
  return (
    <article className={`project-card ${className}`}>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ProjectLink project={project}>View project</ProjectLink>
      </div>
      {children}
    </article>
  );
}

export default function ProjectSection() {
  return (
    <section className="page-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" icon={FiFolder} title="Selected work" />
      <div className="project-grid">
        <ProjectCard project={carpoolit} className="project-carpool">
          <div className="phone-preview" aria-hidden="true">
            <div className="phone-camera" />
            <img src={`${process.env.PUBLIC_URL}/images/Carpoolit.png`} alt="" loading="lazy" width="495" height="336" />
          </div>
        </ProjectCard>
        <ProjectCard project={mp3by4} className="project-audio">
          <AudioPreview />
        </ProjectCard>
      </div>
    </section>
  );
}
