import React, { useEffect, useRef } from 'react';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { BookContents } from './PortfolioBook';
import { projects } from './projects';
import useScrollUpdate, { clampProgress, easeProgress } from './useScrollUpdate';

const shelves = {
  left: [
    [
      ['Harry Potter', 'A fantasy favorite that always belongs on my shelf.', 'Potter'],
      ['Agatha Christie', 'One of my favorite mystery authors.', 'Christie'],
      ['Mystery novels', 'I like following clues and solving the puzzle.', 'Mystery'],
      ['Fantasy', 'Books that make room for new worlds.'],
      ['Reading', 'A way I keep exploring new things.'],
      ['Stories', 'There is always room for another chapter.'],
      ['The library', 'A place to find the next story.', 'Library'],
      ['Reading list', 'Books I want to discover next.', 'To read'],
      ['Book notes', 'Ideas worth keeping after the last page.', 'Notes'],
      ['Case files', 'My soft spot for a good mystery.', 'Cases'],
    ],
    [
      ['Handmade cards', 'I enjoy making cards by hand.', 'Cards'],
      ['Paper craft', 'Cutting, folding, and making with paper.', 'Paper'],
      ['Jigsaw puzzles', 'One piece at a time.', 'Jigsaws'],
      ['Skating', 'Something I used to love doing.'],
      ['Making', 'Turning an idea into something tangible.'],
      ['Exploring', 'Curiosity carries into my work and hobbies.'],
      ['Cut paper', 'Small pieces can make a bigger picture.', 'Paper cuts'],
      ['Handmade', 'I like the care in making something by hand.'],
      ['Design', 'A part of making things that people can use.'],
      ['Patterns', 'I enjoy seeing how pieces fit together.'],
    ],
    [
      ['Writing', 'Notes and articles I have shared on Medium.'],
      ['Q-learning', 'A piece about chess and reinforcement learning.'],
      ['Spiral Matrix', 'An article on array traversal.', 'Spiral'],
      ['N-Queens', 'A backtracking write-up.'],
      ['Two pointers', 'An algorithm pattern I have written about.', 'Pointers'],
      ['Medium', 'Where I share problems I have figured out.'],
      ['Algorithms', 'Problems I enjoy working through.'],
      ['Backtracking', 'The idea behind my N-Queens article.', 'Backtrack'],
      ['Arrays', 'The subject of my Spiral Matrix post.'],
      ['Chess', 'The setting for my Q-learning article.'],
    ],
    [
      ['ACM-VIT', 'Projects and events with a campus community.'],
      ['Vinnovate IT', 'Communications work with a campus group.', 'Vinnovate'],
      ['Campus life', 'Communities that shaped my time at VIT.', 'Campus'],
      ['Events', 'Hybrid Cryptic Hunt and Codex Cryptum.'],
      ['Collaboration', 'Building and organizing alongside others.', 'Together'],
      ['Community', 'The people behind the projects.'],
      ['Gravitas', 'The festival where I helped organize events.'],
      ['Cryptic Hunt', 'One of the events I helped organize.', 'Cryptic'],
      ['Codex Cryptum', 'Another campus event I helped organize.', 'Codex'],
      ['LinkedIn', 'Communications work with Vinnovate IT.'],
    ],
  ],
  right: [
    [
      ['React', 'Interfaces for production and web tools.'],
      ['React Native', 'Mobile flows for campus commuters.', 'Native'],
      ['Go', 'Services behind ride creation and booking.'],
      ['C++', 'The language behind my TCP chat server.'],
      ['PostgreSQL', 'Structured data for production and rides.', 'Postgres'],
      ['Go Fiber', 'The Go framework behind UniPool rides and bookings.', 'Fiber'],
      ['Next.js', 'A web framework used in the UniPool stack.'],
      ['Tailwind CSS', 'Styles used in the UniPool web stack.', 'Tailwind'],
      ['Express.js', 'APIs for RMFPL Production.', 'Express'],
      ['Prisma', 'Data access for RMFPL Production.'],
    ],
    [
      ['RMFPL Production', 'Production records. The bright books show its stack.', 'RMFPL', false, 'rmfpl-production'],
      ['UniPool', 'Campus ridesharing. The bright books show the team stack.', 'UniPool', false, 'unipool'],
      ['Eshita Chokhani', 'Click to pull this book out and open the portfolio.', 'Eshita Chokhani', true],
      ['Windows TCP Chat Server', 'A Windows IPv4 chat server built with the highlighted tools.', 'TCP Chat', false, 'windows-chat-server'],
      ['Projects', 'Selected work with more detail inside.'],
      ['Systems', 'Backend services and networking.'],
      ['Production', 'Tools for shop-floor record keeping.', 'Factory'],
      ['Rides', 'Creating and booking campus rides.'],
      ['Chat', 'A single-client TCP conversation.'],
      ['Selected work', 'A closer look at three projects.', 'Work'],
    ],
    [
      ['Thermo Fisher', 'Software engineering for delivery teams.', 'Thermo'],
      ['Samsung PRISM', 'Named entity recognition research.', 'PRISM'],
      ['Microservices', 'Designing services for engineering workflows.', 'Services'],
      ['Workflows', 'Simplifying complicated engineering tasks.'],
      ['Research', 'Data processing and inference work.'],
      ['Automation', 'Reducing manual engineering effort.'],
      ['Neo4j', 'A graph schema for product context.'],
      ['Temporal', 'Workflow orchestration in my current role.'],
      ['Kubernetes', 'Separate pods for orchestration and execution.', 'K8s'],
      ['LangChain', 'Deep Agents in a code generation pipeline.'],
    ],
    [
      ['TypeScript', 'Typed JavaScript in the UniPool mobile stack.'],
      ['Expo', 'Tooling for the UniPool mobile app.'],
      ['GORM', 'Database access in the UniPool Go services.'],
      ['Winsock 2', 'Windows sockets for the TCP chat server.', 'Winsock'],
      ['TCP/IP', 'The networking protocol behind the chat server.', 'TCP/IP'],
      ['Firebase Auth', 'Authentication in the UniPool team stack.', 'Firebase'],
      ['Experience', 'The teams and roles that shaped my work.'],
      ['Background', 'Skills and education.'],
      ['Contact', 'Ways to get in touch.'],
      ['SQL', 'Structured queries and data work.'],
    ],
  ],
};

const shelfTones = [
  ['#283849', '#68474f', '#9e876e', '#38595e', '#514a69', '#3c4b58'],
  ['#6a4e53', '#344b5a', '#7d6955', '#384d43', '#8a785f', '#4d4158'],
  ['#304657', '#775853', '#455b51', '#5c5369', '#9c876d', '#374c5b'],
  ['#514a63', '#4e655b', '#79534f', '#364957', '#8c7862', '#5c5266'],
];
const spineHeights = [84, 95, 77, 91, 87, 98];
const spineWidths = [.86, 1.08, .92, 1.15, .82, 1];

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
  const pull = phase(.04, .23);
  const turn = phase(.3, .56);
  const grow = phase(.45, .78);
  const open = phase(.77, .94);
  const loosePiece = reducedMotion ? 0 : 1 - phase(.86, 1);
  const shelfHeight = slotRect.height;
  const shelfWidth = shelfHeight * .71;
  const fullWidth = (book?.clientWidth ?? stage.clientWidth) / 2;
  const startX = slotRect.left - stageRect.left;
  const startY = slotRect.top - stageRect.top;
  const pulledX = startX - 32 * pull;

  section.style.setProperty('--opening-sticky-top', `${stickyTop}px`);
  section.style.setProperty('--shelf-opacity', 1 - phase(.16, .54));
  section.style.setProperty('--intro-opacity', 1 - phase(.24, .56));
  section.style.setProperty('--book-x', `${pulledX + (stageRect.width / 2 - pulledX) * grow}px`);
  section.style.setProperty('--book-y', `${(startY - 42 * pull) * (1 - grow)}px`);
  section.style.setProperty('--book-height', `${shelfHeight + (stageHeight - shelfHeight) * grow}px`);
  section.style.setProperty('--book-width', `${shelfWidth + (fullWidth - shelfWidth) * grow}px`);
  section.style.setProperty('--book-turn', `${-90 * (1 - turn)}deg`);
  section.style.setProperty('--book-face-opacity', phase(.3, .42));
  section.style.setProperty('--pull-spine-opacity', 1 - phase(.29, .4));
  section.style.setProperty('--cover-turn', `${-180 * open}deg`);
  section.style.setProperty('--contents-opacity', phase(.88, 1));
  section.style.setProperty('--puzzle-x', `${56 * loosePiece}px`);
  section.style.setProperty('--puzzle-y', `${32 * loosePiece}px`);
  section.style.setProperty('--puzzle-turn', `${11 * loosePiece}deg`);
  section.dataset.openingReady = 'true';
  section.dataset.openingIdle = progress < .05;
  section.dataset.openingImmersive = progress > .55;
  section.dataset.openingContents = progress >= .88;
  if (progress >= .05 && section.dataset.shelfFocused === 'true') {
    section.querySelector('[data-shelf-active]')?.removeAttribute('data-shelf-active');
    section.querySelectorAll('[data-shelf-connected]').forEach((book) => book.removeAttribute('data-shelf-connected'));
    section.dataset.shelfFocused = 'false';
  }
}

function connectedShelfBooks(section, book) {
  const projectId = book.dataset.projectId;
  if (projectId) {
    const skills = new Set(projects.find((project) => project.id === projectId)?.skills || []);
    return [...section.querySelectorAll('.shelf-spine')].filter((spine) => skills.has(spine.dataset.bookTitle));
  }

  const title = book.dataset.bookTitle;
  return [...section.querySelectorAll('[data-project-id]')].filter((spine) =>
    projects.find((project) => project.id === spine.dataset.projectId)?.skills.includes(title)
  );
}

function clearShelfConnections(hover) {
  hover.connected.forEach((book) => book.removeAttribute('data-shelf-connected'));
  hover.connected = [];
}

function clearShelfFocus(section, hover) {
  window.clearTimeout(hover.activateTimer);
  window.clearTimeout(hover.clearTimer);
  hover.active?.removeAttribute('data-shelf-active');
  clearShelfConnections(hover);
  hover.active = null;
  hover.pending = null;
  hover.activateTimer = null;
  hover.clearTimer = null;
  if (section) section.dataset.shelfFocused = 'false';
}

function scheduleShelfClear(section, hover) {
  window.clearTimeout(hover.activateTimer);
  hover.pending = null;
  hover.activateTimer = null;
  if (hover.clearTimer) return;
  hover.clearTimer = window.setTimeout(() => clearShelfFocus(section, hover), 150);
}

function nearestShelfBook(row, x) {
  let nearest = null;
  let distance = Infinity;
  row.querySelectorAll('.shelf-spine, .shelf-slot').forEach((book) => {
    const bounds = book.getBoundingClientRect();
    const nextDistance = Math.abs(x - bounds.left - bounds.width / 2);
    if (nextDistance < distance) {
      nearest = book;
      distance = nextDistance;
    }
  });
  return nearest;
}

function Bookshelf({ side, onOpen }) {
  return (
    <div className={`opening-bookcase opening-bookcase--${side}`}>
      {shelves[side].map((row, rowIndex) => (
        <div className="shelf-row" key={rowIndex}>
          <div className="shelf-books">
            {row.map(([title, note, spine = title, featured, projectId], position) => {
              const tone = shelfTones[rowIndex][(position + (side === 'right' ? 3 : 0)) % shelfTones[rowIndex].length];
              const style = {
                '--book-color': tone,
                '--spine-height': `${featured ? 98 : spineHeights[(position + rowIndex) % spineHeights.length]}%`,
                '--spine-ratio': spineWidths[(position + rowIndex) % spineWidths.length],
              };
              const BookTag = featured ? 'button' : 'div';
              return (
                <BookTag
                  className={featured ? 'shelf-slot' : 'shelf-spine'}
                  key={title}
                  style={style}
                  data-book-title={title}
                  data-project-id={projectId}
                  {...(featured ? { type: 'button', onClick: onOpen, 'aria-label': "Open Eshita Chokhani's portfolio book" } : { 'aria-hidden': 'true' })}
                >
                  <span className="shelf-label" aria-hidden={featured ? 'true' : undefined}>{spine}</span>
                  <span className="shelf-tooltip" aria-hidden={featured ? 'true' : undefined}><strong>{title}</strong><span>{note}</span></span>
                </BookTag>
              );
            })}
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
      <div className="opening-pull-spine">Eshita Chokhani</div>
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
  const hoverRef = useRef({ active: null, connected: [], pending: null, activateTimer: null, clearTimer: null });
  const openingAnimationRef = useRef(null);
  useScrollUpdate(introRef, updateOpening);

  useEffect(() => () => {
    clearShelfFocus(null, hoverRef.current);
    openingAnimationRef.current?.();
  }, []);

  function handleOpenBook(event) {
    const section = introRef.current;
    if (!section) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      openPortfolio(event);
      return;
    }

    openingAnimationRef.current?.();
    clearShelfFocus(section, hoverRef.current);
    const stage = section.firstElementChild;
    const stageHeight = stage.offsetHeight;
    const stickyTop = Math.min(window.innerWidth <= 900 ? 65 : 0, window.innerHeight - stageHeight);
    const distance = Math.max(1, section.offsetHeight - stageHeight);
    const start = window.scrollY;
    const target = Math.max(0, start + section.getBoundingClientRect().top + distance - stickyTop);
    const duration = Math.max(1100, Math.min(1550, Math.abs(target - start) * 1.45));
    let frame = null;
    let startedAt = null;
    let finished = false;

    function stop(interrupted) {
      if (finished) return;
      finished = true;
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('keydown', cancel);
      openingAnimationRef.current = null;
      if (!interrupted) {
        window.requestAnimationFrame(() => section.querySelector('#book-contents-title')?.focus({ preventScroll: true }));
      }
    }

    function cancel() { stop(true); }

    function step(time) {
      if (startedAt === null) startedAt = time;
      const progress = clampProgress((time - startedAt) / duration);
      const travel = 1 - Math.pow(1 - progress, 1.18);
      window.scrollTo({ top: start + (target - start) * travel, behavior: 'instant' });
      if (progress < 1) frame = window.requestAnimationFrame(step);
      else stop(false);
    }

    openingAnimationRef.current = cancel;
    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('pointerdown', cancel);
    window.addEventListener('keydown', cancel);
    frame = window.requestAnimationFrame(step);
  }

  function handleShelfPointerMove(event) {
    if (event.pointerType === 'touch') return;
    const section = introRef.current;
    const hover = hoverRef.current;
    if (section?.dataset.openingIdle !== 'true') {
      clearShelfFocus(section, hover);
      return;
    }

    const row = event.target.closest?.('.shelf-row');
    if (!row || !section.contains(row)) {
      scheduleShelfClear(section, hover);
      return;
    }

    window.clearTimeout(hover.clearTimer);
    hover.clearTimer = null;
    if (hover.active && !hover.active.hasAttribute('data-shelf-active')) hover.active = null;
    const book = event.target.closest?.('.shelf-spine, .shelf-slot') || nearestShelfBook(row, event.clientX);
    if (!book || book === hover.active || book === hover.pending) return;

    window.clearTimeout(hover.activateTimer);
    hover.pending = book;
    hover.activateTimer = window.setTimeout(() => {
      hover.pending = null;
      hover.activateTimer = null;
      if (section.dataset.openingIdle !== 'true') return;
      hover.active?.removeAttribute('data-shelf-active');
      clearShelfConnections(hover);
      book.setAttribute('data-shelf-active', 'true');
      hover.connected = connectedShelfBooks(section, book);
      hover.connected.forEach((connected) => connected.setAttribute('data-shelf-connected', 'true'));
      section.dataset.shelfFocused = 'true';
      hover.active = book;
    }, 85);
  }

  function handleShelfPointerLeave() {
    scheduleShelfClear(introRef.current, hoverRef.current);
  }

  return (
    <section className="intro" id="home" aria-labelledby="intro-title" ref={introRef}>
      <div className="opening-stage" onPointerMove={handleShelfPointerMove} onPointerLeave={handleShelfPointerLeave}>
        <Bookshelf side="left" onOpen={handleOpenBook} />
        <div className="intro-copy">
          <h1 id="intro-title">Eshita <span>Chokhani</span></h1>
          <p className="intro-role">Software Development Engineer I at Thermo Fisher Scientific</p>
          <p className="intro-summary">I think the books we read say as much about us as our projects and experiences. Here are a few I love, alongside work I've built. I hope this shelf keeps growing.</p>
          <p className="intro-book-invite">Read one too, or have a recommendation?</p>
          <div className="intro-links">
            <a className="intro-primary" href="#explore" onClick={openPortfolio}>Open portfolio <FiArrowDown aria-hidden="true" /></a>
            <a className="intro-book-contact" href="#contact">Let's talk books <FiArrowDown aria-hidden="true" /></a>
            <a className="text-link" href={`${process.env.PUBLIC_URL}/assets/Eshita_Chokhani_Resume.pdf`} target="_blank" rel="noopener noreferrer">
              Résumé <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <p className="intro-shelf-hint">Hover a project spine to see the tools behind it.</p>
        </div>
        <Bookshelf side="right" onOpen={handleOpenBook} />
        <OpeningVolume />
        <BookContents />
      </div>
      <div className="opening-runway" aria-hidden="true" />
    </section>
  );
}
