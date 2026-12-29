import React, { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { communities } from './community';

const branches = [
  {
    id: 'engineering', title: 'Engineering',
    topics: [
      { id: 'web', title: 'Web & mobile', note: 'Interfaces for factory teams and campus commuters.', href: '#projects', link: 'Selected work' },
      { id: 'backend', title: 'Backend & systems', note: 'APIs, workflow automation, and the systems behind them.', href: '#about', link: 'Skills and background' },
      { id: 'research', title: 'Applied research', note: 'Data processing and inference for Indian-English named entity recognition at Samsung PRISM.', href: '#experience', link: 'Experience' },
    ],
  },
  {
    id: 'campus', title: 'Campus community',
    topics: communities.map(({ id, mapAnchor, name, preview }) => ({
      id, anchor: mapAnchor, title: name, note: preview,
      href: `#community-${id}`, link: 'Community details',
    })),
  },
  {
    id: 'hobbies', title: 'Hobbies',
    topics: [
      {
        id: 'craft', title: 'Craft', note: 'I enjoy making things by hand.',
        topics: [{ id: 'cards', title: 'Card making', note: 'I make cards by hand.' }],
      },
      {
        id: 'books', title: 'Books', note: 'I like reading fantasy and mysteries.',
        topics: [
          { id: 'harry-potter', title: 'Harry Potter', note: 'Harry Potter has a spot on my bookshelf.' },
          {
            id: 'mysteries', title: 'Mystery novels', note: 'Mysteries are one of my favorite genres.',
            topics: [{ id: 'agatha-christie', title: 'Agatha Christie', note: 'Agatha Christie is one of my favorite mystery authors.' }],
          },
        ],
      },
      { id: 'jigsaws', title: 'Jigsaw puzzles', note: 'I like solving jigsaws.' },
      { id: 'skating', title: 'Skating', note: 'I used to skate.' },
    ],
  },
];

function MapTopics({ topics, parentPath, interaction }) {
  const { activePath, selectedPath, setHoveredPath, setFocusedPath, selectPath } = interaction;
  return (
    <ul className="foldout-tree">
      {topics.map((topic) => {
        const path = [...parentPath, topic.id];
        const selected = selectedPath?.at(-1) === topic.id;
        return (
          <li key={topic.id} className="foldout-node" data-muted={Boolean(activePath && !activePath.includes(topic.id))}>
            <button
              type="button"
              id={topic.anchor}
              className="foldout-topic"
              data-active={activePath?.at(-1) === topic.id}
              aria-expanded={selected}
              aria-controls={`map-note-${topic.id}`}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setHoveredPath(path);
              }}
              onPointerLeave={() => setHoveredPath(null)}
              onFocus={() => setFocusedPath(path)}
              onBlur={() => setFocusedPath(null)}
              onClick={() => selectPath(path)}
            >
              <span>{topic.title}</span>
            </button>
            <div className="foldout-note" id={`map-note-${topic.id}`} hidden={!selected}>
              <p>{topic.note}</p>
              {topic.href && <a className="text-link" href={topic.href}>{topic.link} <FiArrowUpRight aria-hidden="true" /></a>}
            </div>
            {topic.topics && <MapTopics topics={topic.topics} parentPath={path} interaction={interaction} />}
          </li>
        );
      })}
    </ul>
  );
}

export default function PortfolioMap() {
  const [selectedPath, setSelectedPath] = useState(null);
  const [hoveredPath, setHoveredPath] = useState(null);
  const [focusedPath, setFocusedPath] = useState(null);
  const activePath = hoveredPath || focusedPath || selectedPath;

  function resetMap() {
    setSelectedPath(null);
    setHoveredPath(null);
    setFocusedPath(null);
  }

  function selectPath(path) {
    setSelectedPath((current) => current?.at(-1) === path.at(-1) ? null : path);
  }

  const interaction = { activePath, selectedPath, setHoveredPath, setFocusedPath, selectPath };

  return (
    <div className="chapter-map" id="portfolio-map" role="group" aria-label="Portfolio map">
      <div className="foldout-paper" onKeyDown={(event) => {
        if (event.key === 'Escape') resetMap();
      }}>
        {branches.map(({ id, title, topics }) => (
          <div key={id} className="foldout-branch" data-muted={Boolean(activePath && activePath[0] !== id)}>
            <h3>{title}</h3>
            <MapTopics topics={topics} parentPath={[id]} interaction={interaction} />
          </div>
        ))}
      </div>
    </div>
  );
}
