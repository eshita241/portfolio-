import React from 'react';
import { BsArrowUpRight } from 'react-icons/bs';

export default function ProjectCard({ title, description, url, linkLabel }) {
  return (
    <article className="flex h-full flex-col rounded-lg border-y-2 border-grey p-5 shadow-lg transition-colors hover:border-white sm:p-6">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-text2">{description}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} on ${linkLabel} (opens in a new tab)`}
        className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-sm text-green hover:underline"
      >
        {linkLabel}
        <BsArrowUpRight aria-hidden="true" />
      </a>
    </article>
  );
}
