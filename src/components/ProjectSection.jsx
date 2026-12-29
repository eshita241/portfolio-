import React, { useState } from 'react';
import { FiFolder } from 'react-icons/fi';
import { LuCar, LuFactory, LuMessagesSquare } from 'react-icons/lu';
import ProjectCaseStudy from './ProjectCaseStudy';
import { ChatPreview, ProductionPreview, RidePreview } from './ProjectPreviews';
import SectionHeading from './SectionHeading';
import { projects } from './projects';

const presentations = {
  'rmfpl-production': { Preview: ProductionPreview, icon: LuFactory },
  'windows-chat-server': { Preview: ChatPreview, icon: LuMessagesSquare },
  unipool: { Preview: RidePreview, icon: LuCar },
};

export default function ProjectSection() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section className="page-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" icon={FiFolder} title="Selected work" />
      <div className="project-studies">
        {projects.map((project) => {
          const { Preview, icon } = presentations[project.id] || {};
          return (
            <ProjectCaseStudy
              key={project.id}
              {...project}
              icon={icon}
              expanded={expandedId === project.id}
              onToggle={() => setExpandedId((current) => current === project.id ? null : project.id)}
            >
              {Preview && <Preview />}
            </ProjectCaseStudy>
          );
        })}
      </div>
    </section>
  );
}
