import React, { useRef } from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import Background from './Background';
import BeyondWork from './BeyondWork';
import Contact from './Contact';
import Experience from './Experience';
import FootstepTrail from './FootstepTrail';
import GetToKnowMe from './GetToKnowMe';
import PortraitPuzzle from './PortraitPuzzle';
import ProjectSection from './ProjectSection';
import useScrollUpdate from './useScrollUpdate';

const chapters = [
  { id: 'explore', title: 'Get to know me', Content: GetToKnowMe },
  { id: 'projects', title: 'Selected work', Content: ProjectSection },
  { id: 'experience', title: 'Experience', Content: Experience },
  { id: 'about', title: 'Background', Content: Background },
  { id: 'beyond-work', title: 'Beyond Work', Content: BeyondWork },
  { id: 'contact', title: 'Contact Me', Content: Contact },
];

export function BookContents() {
  return (
    <div className="opening-contents">
      <div className="contents-portrait"><PortraitPuzzle /></div>
      <nav className="book-contents-nav" aria-labelledby="book-contents-title">
        <h2 id="book-contents-title" tabIndex={-1}>Contents</h2>
        <ol>
          {chapters.map(({ id, title }, index) => (
            <li key={id}>
              <a href={`#${id}`}><span aria-hidden="true">{index + 1}</span>{title}<FiArrowRight aria-hidden="true" /></a>
            </li>
          ))}
        </ol>
        <p className="contents-direction">Scroll down to read from the beginning, or choose a chapter.</p>
      </nav>
    </div>
  );
}

const readingParts = new WeakMap();

function updateReadingPosition(book) {
  let parts = readingParts.get(book);
  if (!parts) {
    parts = {
      header: book.closest('.site-paper').querySelector('.site-header'),
      navigation: book.querySelector('.book-chapter-nav'),
      sections: chapters.map(({ id }) => book.querySelector(`#${id}`)),
      links: [...book.querySelectorAll('.book-chapter-nav a')],
      currentNumber: book.querySelector('[data-current-chapter-number]'),
      currentTitle: book.querySelector('[data-current-chapter-title]'),
    };
    readingParts.set(book, parts);
  }

  const { header, navigation, sections, links, currentNumber, currentTitle } = parts;
  const headerHeight = window.innerWidth <= 900 ? header.offsetHeight : 0;
  book.style.setProperty('--reading-nav-top', `${headerHeight}px`);
  const readingLine = headerHeight + navigation.offsetHeight + Math.min(96, window.innerHeight * .12);
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= readingLine) current = index;
  });
  const contactBounds = sections[sections.length - 1].getBoundingClientRect();
  const visibleContact = Math.min(window.innerHeight, contactBounds.bottom) - Math.max(readingLine, contactBounds.top);
  if (visibleContact >= Math.min(220, window.innerHeight * .25)) current = chapters.length - 1;

  currentNumber.textContent = String(current + 1).padStart(2, '0');
  currentTitle.textContent = chapters[current].title;
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function ChapterNavigation() {
  return (
    <nav className="book-chapter-nav" aria-label="Book chapters">
      <p className="book-chapter-current">
        <span>Chapter <span data-current-chapter-number>01</span> / {String(chapters.length).padStart(2, '0')}</span>
        <strong data-current-chapter-title>{chapters[0].title}</strong>
      </p>
      <ol>
        {chapters.map(({ id, title }, index) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={index === 0 ? 'location' : undefined} aria-label={`Chapter ${index + 1}: ${title}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span className="book-chapter-link-title">{title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function PageNavigation({ index, previous, next }) {
  return (
    <nav className="book-page-nav" aria-label={`Page ${index + 1} of the portfolio`}>
      {previous && <a className="text-link book-prev" href={`#${previous.id}`}><FiArrowLeft aria-hidden="true" /> Previous: {previous.title}</a>}
      <span className="book-page-count">Chapter {index + 1} / {chapters.length}</span>
      {next && <a className="text-link book-next" href={`#${next.id}`}>Next: {next.title} <FiArrowRight aria-hidden="true" /></a>}
    </nav>
  );
}

export default function PortfolioBook() {
  const bookRef = useRef(null);
  useScrollUpdate(bookRef, updateReadingPosition);

  return (
    <div className="portfolio-book" aria-label="Portfolio book" ref={bookRef}>
      <FootstepTrail />
      <ChapterNavigation />
      {chapters.map(({ id, Content }, index) => {
        const previous = chapters[index - 1];
        const next = chapters[index + 1];
        return (
          <div className="book-spread" key={id}>
            <div className="book-page">
              <Content />
              <PageNavigation index={index} previous={previous} next={next} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
