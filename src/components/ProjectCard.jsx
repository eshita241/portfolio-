import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

export default function ProjectCard({ title, description, url, linkLabel }) {
  return (
    <article className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} on ${linkLabel} (opens in a new tab)`}
        className="text-link"
      >
        {linkLabel}
        <FiArrowUpRight aria-hidden="true" />
      </a>
    </article>
  );
}
