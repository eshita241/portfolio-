import React from 'react';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';

export default function ProjectCaseStudy({
  id, title, category, overview, contributions, skills, skillTracks, url, linkLabel, teamProject,
  icon: Icon, expanded, onToggle, children,
}) {
  const detailsId = `${id}-details`;

  return (
    <article className="project-study" id={id} aria-labelledby={`${id}-title`}>
      <header className="project-summary">
        <div className="project-title-group">
          {Icon && <span className="project-mark" aria-hidden="true"><Icon /></span>}
          <div>
            <p className="project-context">{category}{teamProject && ' · Team project'}</p>
            <h3 id={`${id}-title`}>{title}</h3>
          </div>
        </div>
        <div>
          <p className="project-overview">{overview}</p>
          <div className="project-actions">
            <button
              type="button"
              className="text-link project-toggle"
              aria-label={`Details for ${title}`}
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={onToggle}
            >
              Details <FiChevronDown aria-hidden="true" />
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} on ${linkLabel} (opens in a new tab)`}
              className="text-link"
            >
              {linkLabel} <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
      <div className="project-details" id={detailsId} hidden={!expanded}>
        <div className="project-study-detail">
          <h4>{teamProject ? 'My contribution' : 'What I built'}</h4>
          <ul className="project-contributions">
            {contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
          </ul>
        </div>
        <div className="project-sample">
          {children}
          <div className="project-technology">
            <h4 id={`${id}-stack-title`}>{teamProject ? 'Team stack' : 'Technologies used'}</h4>
            {skillTracks ? (
              <ul className="project-stack project-stack--grouped" aria-labelledby={`${id}-stack-title`}>
                {skillTracks.map(({ label, skills: track }) => (
                  <li key={label}><strong>{label}</strong><span>{track.join(' · ')}</span></li>
                ))}
              </ul>
            ) : (
              <ul className="project-stack" aria-labelledby={`${id}-stack-title`}>
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
