import React from 'react';
import { FiArrowUpRight, FiFolder, FiMapPin } from 'react-icons/fi';
import { LuLeaf } from 'react-icons/lu';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';

const uniPool = {
  title: 'UniPool',
  description: 'Built ride creation and booking services in Go Fiber and integrated authentication for 600+ active users. Refined the React Native app’s ride-sharing flows based on commuter needs.',
  url: 'https://play.google.com/store/apps/details?id=com.carpoolitapp&hl=en_IN',
  linkLabel: 'Google Play',
};

const projects = [
  {
    title: 'RMFPL Production',
    description: 'Digitized 90% of production record-keeping with a touch-friendly React interface and capacity warnings. Built authenticated Express.js APIs backed by Prisma and PostgreSQL, with role-based access and audit logs.',
    url: 'https://github.com/eshita241/rmfpl_prod',
    linkLabel: 'GitHub',
  },
  {
    title: 'Windows TCP Chat Server',
    description: 'Built a single-client IPv4 chat server in C++ with Winsock 2. Added diagnostics for Winsock initialization, socket creation, and failures when binding or listening.',
    url: 'https://github.com/eshita241/chatApplication',
    linkLabel: 'GitHub',
  },
  uniPool,
];

export function FeaturedWork() {
  return (
    <section className="featured-section" aria-labelledby="featured-title">
      <div className="featured-work">
        <div className="featured-heading">
          <h2 id="featured-title">Featured work</h2>
          <a className="text-link" href={uniPool.url} target="_blank" rel="noopener noreferrer">
            Explore UniPool <FiArrowUpRight aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="featured-stage">
          <div className="app-preview">
            <div className="app-preview-header">
              <span className="app-brand"><LuLeaf aria-hidden="true" /> UniPool</span>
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

export default function ProjectSection() {
  return (
    <section className="page-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" icon={FiFolder} title="Selected work" />
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
      </div>
    </section>
  );
}
