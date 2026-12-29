import React from 'react';
import { FiArrowUpRight, FiEdit3 } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { communities } from './community';

const medium = 'https://medium.com/@eshitachokhani';
const posts = [
  {
    title: '14 quiet moves later, the game was over.',
    topic: 'Chess and Q-learning',
    date: '2026-02-16',
    dateLabel: 'Feb 2026',
    slug: '14-quiet-moves-later-the-game-was-over-a92de12370ad',
    cover: 'chess.png',
    coverFillsFrame: true,
  },
  {
    title: 'Spiral Matrix',
    topic: 'Array traversal',
    date: '2025-05-14',
    dateLabel: 'May 2025',
    slug: 'spiral-matrix-6bbc3a0510b3',
    cover: 'spiral-matrix.png',
  },
  {
    title: 'N-Queens',
    topic: 'Backtracking',
    date: '2025-05-12',
    dateLabel: 'May 2025',
    slug: 'n-queens-a23664e2207e',
    cover: 'n-queens.png',
  },
  {
    title: 'Container with most water',
    topic: 'Two pointers',
    date: '2025-05-10',
    dateLabel: 'May 2025',
    slug: 'container-with-most-water-b6986e8d01c7',
    cover: 'container-with-most-water.jpeg',
  },
];

export default function BeyondWork() {
  return (
    <section className="page-section beyond-work" id="beyond-work" aria-labelledby="beyond-work-title">
      <SectionHeading id="beyond-work-title" icon={FiEdit3} title="Beyond Work" />
      <div className="writing-layout">
        <div className="writing-intro">
          <div>
            <h3>Writing</h3>
            <p>Notes on algorithms and problems I’ve enjoyed figuring out.</p>
          </div>
          <a className="text-link" href={medium} target="_blank" rel="noopener noreferrer">
            Read on Medium <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <ul className="writing-cards">
          {posts.map(({ title, topic, date, dateLabel, slug, cover, coverFillsFrame }) => (
            <li key={slug}>
              <a className="writing-card" href={`${medium}/${slug}`} target="_blank" rel="noopener noreferrer">
                <div className="writing-cover" data-fill={coverFillsFrame}>
                  <img src={`${process.env.PUBLIC_URL}/images/writing/${cover}`} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="writing-card-body">
                  <div className="writing-card-title">
                    <h4>{title}</h4>
                    <FiArrowUpRight aria-hidden="true" />
                  </div>
                  <div className="writing-card-meta">
                    <span>{topic}</span>
                    <time dateTime={date}>{dateLabel}</time>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="community-layout" id="community" aria-labelledby="community-title">
        <div className="community-intro">
          <h3 id="community-title">Community</h3>
          <p>Campus groups where I built, organized, and shared ideas with others.</p>
        </div>
        <div className="community-list">
          {communities.map(({ id, name, focus, period, logo, contribution }) => (
            <article className="community-entry" id={`community-${id}`} key={id} aria-labelledby={`community-${id}-title`}>
              <div className="community-entry-heading">
                <img src={`${process.env.PUBLIC_URL}/images/${logo}`} alt="" loading="lazy" className="community-logo" />
                <div>
                  <span className="community-focus">{focus}</span>
                  <h4 id={`community-${id}-title`}>{name}</h4>
                  <p className="community-period">{period}</p>
                </div>
              </div>
              <p className="community-contribution">{contribution}</p>
            </article>
          ))}
        </div>
      </div>
      <p className="beyond-work-note">I like making cards, solving jigsaws, and reading everything from Harry Potter to Agatha Christie. I used to skate, too.</p>
    </section>
  );
}
