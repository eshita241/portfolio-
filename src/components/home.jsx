import React, { useRef } from 'react';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { BookContents } from './PortfolioBook';
import useScrollUpdate, { clampProgress, easeProgress } from './useScrollUpdate';

const shelves = [
  [
    { color: '#314e78', height: 76, width: .8 },
    { color: '#b3504d', height: 90, width: 1.14 },
    { color: '#e5a54c', ink: '#41260e', height: 68, width: .75 },
    { title: 'Harry Potter', color: '#604397', height: 96, width: 1.1 },
    { color: '#326451', height: 82, width: .85 },
    { color: '#e2a5bc', ink: '#4d253b', height: 73, width: .88 },
    { color: '#528297', height: 65, width: .7, lean: 8 },
  ],
  [
    { color: '#7f3d64', height: 69, width: .8 },
    { color: '#dcc776', ink: '#373016', height: 88, width: 1.1 },
    { title: 'Mystery novels', color: '#316c74', height: 94, width: .94 },
    { featured: true },
    { color: '#bb594a', height: 82, width: 1.03 },
    { title: 'Agatha Christie', color: '#2b416e', height: 91, width: 1.06 },
    { color: '#729267', ink: '#212c19', height: 71, width: .77 },
  ],
  [
    { color: '#d49868', ink: '#40240f', height: 66, width: .71, lean: -8 },
    { color: '#315f72', height: 85, width: 1 },
    { color: '#b17fbb', ink: '#361943', height: 73, width: .87 },
    { color: '#a04455', height: 92, width: 1.16 },
    { color: '#6b7fc8', ink: '#17284d', height: 80, width: .95 },
    { color: '#dda740', ink: '#3c2608', height: 95, width: 1.1 },
    { color: '#3c7063', height: 66, width: .77 },
  ],
];

const openingParts = new WeakMap();

function updateOpening(section, reducedMotion) {
  let parts = openingParts.get(section);
  if (!parts) {
    const stage = section.firstElementChild;
    parts = { stage, slot: stage.querySelector('.shelf-slot'), book: section.nextElementSibling };
    openingParts.set(section, parts);
  }
  const { stage, slot, book } = parts;
  const stageRect = stage.getBoundingClientRect();
  const slotRect = slot.getBoundingClientRect();
  const stageHeight = stage.offsetHeight;
  const headerOffset = window.innerWidth <= 900 ? 65 : 0;
  const stickyTop = Math.min(headerOffset, window.innerHeight - stageHeight);
  const distance = Math.max(1, section.offsetHeight - stageHeight);
  const progress = reducedMotion ? 0 : clampProgress((stickyTop - section.getBoundingClientRect().top) / distance);
  const phase = (start, end) => easeProgress(clampProgress((progress - start) / (end - start)));
  const pull = phase(.05, .25);
  const turn = phase(.18, .48);
  const grow = phase(.36, .76);
  const open = phase(.73, .94);
  const loosePiece = reducedMotion ? 0 : 1 - phase(.86, 1);
  const shelfHeight = slotRect.height;
  const shelfWidth = shelfHeight * .71;
  const fullWidth = (book?.clientWidth ?? stage.clientWidth) / 2;
  const startX = slotRect.left - stageRect.left;
  const startY = slotRect.top - stageRect.top;

  section.style.setProperty('--opening-sticky-top', `${stickyTop}px`);
  section.style.setProperty('--shelf-opacity', 1 - phase(.16, .54));
  section.style.setProperty('--intro-opacity', 1 - phase(.24, .56));
  section.style.setProperty('--book-x', `${startX + (stageRect.width / 2 - startX) * grow}px`);
  section.style.setProperty('--book-y', `${(startY - 24 * pull) * (1 - grow)}px`);
  section.style.setProperty('--book-height', `${shelfHeight + (stageHeight - shelfHeight) * grow}px`);
  section.style.setProperty('--book-width', `${shelfWidth + (fullWidth - shelfWidth) * grow}px`);
  section.style.setProperty('--book-turn', `${-90 * (1 - turn)}deg`);
  section.style.setProperty('--book-face-opacity', phase(.13, .25));
  section.style.setProperty('--cover-turn', `${-180 * open}deg`);
  section.style.setProperty('--contents-opacity', phase(.88, 1));
  section.style.setProperty('--puzzle-x', `${56 * loosePiece}px`);
  section.style.setProperty('--puzzle-y', `${32 * loosePiece}px`);
  section.style.setProperty('--puzzle-turn', `${11 * loosePiece}deg`);
  section.dataset.openingReady = 'true';
  section.dataset.openingImmersive = progress > .55;
  section.dataset.openingContents = progress >= .88;
}

function Bookshelf() {
  return (
    <div className="opening-bookcase" aria-hidden="true">
      {shelves.map((row, index) => (
        <div className="shelf-row" key={index}>
          <div className="shelf-books">
            {row.map(({ title, color, ink, height, width, lean, featured }, position) => featured ? (
              <div className="shelf-slot" key="portfolio"><span>Eshita Chokhani</span></div>
            ) : (
              <div className="shelf-spine" key={position} style={{
                '--book-color': color, '--spine-text': ink, '--spine-height': `${height}%`,
                '--spine-ratio': width, '--spine-lean': `${lean || 0}deg`,
              }}>{title}</div>
            ))}
          </div>
          <div className="shelf-ledge" />
        </div>
      ))}
    </div>
  );
}

function OpeningVolume() {
  return (
    <div className="opening-volume" aria-hidden="true">
      <div className="feature-volume">
        <div className="feature-pages" />
        <div className="feature-cover">
          <div className="cover-front"><strong>Eshita<br />Chokhani</strong><span>Portfolio</span></div>
          <div className="cover-inside" />
        </div>
        <div className="feature-spine">Eshita Chokhani</div>
      </div>
    </div>
  );
}

function openPortfolio(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const section = document.getElementById('explore');
  if (!section) return;

  event.preventDefault();
  if (window.location.hash !== '#explore') window.history.pushState(null, '', '#explore');
  section.querySelector('h2').focus({ preventScroll: true });
  section.scrollIntoView({ behavior: 'instant' });
}

export default function Home() {
  const introRef = useRef(null);
  useScrollUpdate(introRef, updateOpening);

  return (
    <section className="intro" id="home" aria-labelledby="intro-title" ref={introRef}>
      <div className="opening-stage">
        <div className="intro-copy">
          <h1 id="intro-title">Eshita <span>Chokhani</span></h1>
          <p className="intro-role">Software Development Engineer I at Thermo Fisher Scientific</p>
          <p className="intro-summary">I like making complicated workflows simpler and building software people can rely on.</p>
          <div className="intro-links">
            <a className="intro-primary" href="#explore" onClick={openPortfolio}>Open portfolio <FiArrowDown aria-hidden="true" /></a>
            <a className="text-link" href={`${process.env.PUBLIC_URL}/assets/Eshita_Chokhani_Resume.pdf`} target="_blank" rel="noopener noreferrer">
              Résumé <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <Bookshelf />
        <OpeningVolume />
        <BookContents />
      </div>
      <div className="opening-runway" aria-hidden="true" />
    </section>
  );
}
