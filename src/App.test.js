import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('shows the current profile, experience, and selected projects', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Eshita Chokhani' })).toBeInTheDocument();
  expect(screen.getByText(/books we read say as much about us/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Vellore Institute of Technology' })).toBeInTheDocument();
  expect(screen.getByText(/B\.Tech in Information Technology.*2026/)).toBeInTheDocument();

  const experience = screen.getByRole('region', { name: 'Experience' });
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
  const menuToggle = within(navigation).getByRole('button', { name: 'Open navigation' });
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menuToggle);
  expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(within(navigation).getByRole('list'));
  expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('heading', { name: 'Eshita Chokhani' }));
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menuToggle);
  const experienceLink = within(navigation).getByRole('link', { name: 'Experience' });
  expect(experienceLink).toHaveAttribute('href', `#${experience.id}`);
  fireEvent.keyDown(experienceLink, { key: 'Escape' });
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  expect(menuToggle).toHaveFocus();
  fireEvent.click(menuToggle);
  fireEvent.click(experienceLink);
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  const thermoFisher = within(experience).getByRole('heading', { name: 'Thermo Fisher Scientific' }).closest('article');
  expect(thermoFisher).toHaveTextContent('June 2026 – Present');
  expect(thermoFisher).toHaveTextContent('January 2026 – June 2026');
  expect(within(thermoFisher).getByRole('heading', { name: 'Software Development Engineer I (SDE I)' })).toBeInTheDocument();
  expect(within(thermoFisher).getByRole('heading', { name: 'Software Engineer Intern' })).toBeInTheDocument();
  expect(within(experience).getByRole('heading', { name: 'Samsung R&D Institute India (Samsung PRISM)' })).toBeInTheDocument();
  const timeline = within(experience).getByRole('navigation', { name: 'Experience timeline' });
  expect(within(timeline).getAllByRole('link').map((link) => link.hash)).toEqual(['#thermo-sde', '#thermo-intern', '#samsung-research']);
  expect(experience.querySelector('#samsung-research')).toHaveTextContent('Research Intern');

  expect(screen.getByRole('link', { name: /RMFPL Production on GitHub/ })).toHaveAttribute('href', 'https://github.com/eshita241/rmfpl_prod');
  expect(screen.getByRole('link', { name: /Windows TCP Chat Server on GitHub/ })).toHaveAttribute('href', 'https://github.com/eshita241/chatApplication');
  expect(screen.getByRole('link', { name: /UniPool on Google Play/ })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.carpoolitapp&hl=en_IN');
  expect(screen.queryByRole('heading', { name: 'Featured work' })).not.toBeInTheDocument();
});

test('opens the personal page from the bookshelf and keeps campus details in the map', () => {
  render(<App />);

  const opening = screen.getByRole('region', { name: 'Eshita Chokhani' });
  expect(within(opening).getByText('Harry Potter')).toBeVisible();
  expect(within(opening).getByText('Agatha Christie')).toBeVisible();
  expect(opening.querySelectorAll('.opening-bookcase')).toHaveLength(2);
  expect(opening.querySelectorAll('.shelf-row')).toHaveLength(8);
  expect(opening.querySelectorAll('.shelf-spine')).toHaveLength(79);
  expect(opening.querySelectorAll('.shelf-tooltip')).toHaveLength(80);
  expect(within(opening).getByRole('button', { name: "Open Eshita Chokhani's portfolio book" })).toBeVisible();
  expect(within(opening).getByRole('link', { name: /Let's talk books/ })).toHaveAttribute('href', '#contact');
  const contents = within(opening).getByRole('navigation', { name: 'Contents' });
  expect(within(contents).getAllByRole('link')).toHaveLength(6);
  expect(within(contents).getByRole('link', { name: 'Contact Me' })).toHaveAttribute('href', '#contact');
  expect(within(contents.closest('.opening-contents')).getByRole('img', { name: /Portrait of Eshita Chokhani/ })).toBeInTheDocument();

  const personalPage = screen.getByRole('region', { name: 'Get to know me' });
  expect(within(personalPage).queryByRole('img', { name: /Portrait of Eshita Chokhani/ })).not.toBeInTheDocument();
  expect(within(personalPage).getByText(/I’m a software engineer at Thermo Fisher Scientific/)).toBeVisible();
  expect(within(personalPage).getByRole('group', { name: 'Portfolio map' })).toBeVisible();
  expect(within(personalPage).queryByText('Portfolio map')).not.toBeInTheDocument();
  const firstPage = screen.getByRole('navigation', { name: 'Page 1 of the portfolio' });
  expect(within(firstPage).getByRole('link', { name: 'Next: Selected work' })).toHaveAttribute('href', '#projects');
  const scrollIntoView = jest.fn();
  personalPage.scrollIntoView = scrollIntoView;
  const initialUrl = window.location.href;
  try {
    fireEvent.click(within(opening).getByRole('link', { name: 'Open portfolio' }));
    expect(window.location.hash).toBe('#explore');
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant' });
    expect(within(personalPage).getByRole('heading', { name: 'Get to know me' })).toHaveFocus();
  } finally {
    window.history.replaceState(null, '', initialUrl);
  }
  const map = within(personalPage).getByRole('group', { name: 'Portfolio map' });
  fireEvent.click(within(map).getByRole('button', { name: 'ACM-VIT' }));
  expect(within(map).getByText(/Building with ACM-VIT/)).toBeVisible();
  expect(within(map).getByRole('link', { name: 'Community details' })).toHaveAttribute('href', '#community-acm');
  fireEvent.click(within(map).getByRole('button', { name: 'Vinnovate IT' }));
  expect(within(map).getByText(/LinkedIn communications/)).toBeVisible();
  expect(within(map).getByRole('link', { name: 'Community details' })).toHaveAttribute('href', '#community-vinnovate');
  expect(within(personalPage).getAllByRole('heading', { name: 'Campus community' })).toHaveLength(1);
});

test('keeps book focus steady across small pointer gaps before clearing it', () => {
  const { unmount } = render(<App />);
  const opening = screen.getByRole('region', { name: 'Eshita Chokhani' });
  const stage = opening.querySelector('.opening-stage');
  const [first, second] = opening.querySelectorAll('.shelf-spine');
  jest.useFakeTimers();

  try {
    fireEvent.pointerMove(first, { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(85));
    expect(first).toHaveAttribute('data-shelf-active', 'true');
    expect(opening).toHaveAttribute('data-shelf-focused', 'true');

    fireEvent.pointerMove(stage.querySelector('.intro-copy'), { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(75));
    expect(first).toHaveAttribute('data-shelf-active', 'true');

    fireEvent.pointerMove(second, { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(85));
    expect(first).not.toHaveAttribute('data-shelf-active');
    expect(second).toHaveAttribute('data-shelf-active', 'true');

    fireEvent.pointerLeave(stage, { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(150));
    expect(opening).toHaveAttribute('data-shelf-focused', 'false');
    expect(second).not.toHaveAttribute('data-shelf-active');
  } finally {
    unmount();
    jest.useRealTimers();
  }
});

test('traces project books to the tools used to build them', () => {
  const { unmount } = render(<App />);
  const opening = screen.getByRole('region', { name: 'Eshita Chokhani' });
  const stage = opening.querySelector('.opening-stage');
  const book = (title) => [...opening.querySelectorAll('.shelf-spine')].find((spine) => spine.dataset.bookTitle === title);
  const rmfpl = opening.querySelector('[data-project-id="rmfpl-production"]');
  const unipool = opening.querySelector('[data-project-id="unipool"]');
  jest.useFakeTimers();

  try {
    fireEvent.pointerMove(rmfpl, { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(85));
    for (const skill of ['React', 'Express.js', 'Prisma', 'PostgreSQL']) {
      expect(book(skill)).toHaveAttribute('data-shelf-connected', 'true');
    }
    expect(book('C++')).not.toHaveAttribute('data-shelf-connected');

    fireEvent.pointerMove(unipool, { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(85));
    for (const skill of ['Go', 'Go Fiber', 'GORM', 'React Native', 'PostgreSQL']) {
      expect(book(skill)).toHaveAttribute('data-shelf-connected', 'true');
    }
    expect(book('Express.js')).not.toHaveAttribute('data-shelf-connected');

    fireEvent.pointerMove(book('React'), { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(85));
    expect(rmfpl).toHaveAttribute('data-shelf-connected', 'true');
    expect(unipool).toHaveAttribute('data-shelf-connected', 'true');

    fireEvent.pointerLeave(stage, { pointerType: 'mouse' });
    act(() => jest.advanceTimersByTime(150));
    expect(opening.querySelector('[data-shelf-connected]')).toBeNull();
  } finally {
    unmount();
    jest.useRealTimers();
  }
});

test('shows the map inline, highlights the connected path, and links topics to the book', () => {
  render(<App />);

  const map = within(screen.getByRole('group', { name: 'Portfolio map' }));
  const agatha = map.getByRole('button', { name: 'Agatha Christie' });
  const books = map.getByRole('button', { name: 'Books' });
  const craft = map.getByRole('button', { name: 'Craft' });
  expect(books.closest('li')).toContainElement(agatha);
  fireEvent.pointerEnter(agatha);
  expect(books.closest('li')).toHaveAttribute('data-muted', 'false');
  expect(craft.closest('li')).toHaveAttribute('data-muted', 'true');
  fireEvent.pointerLeave(agatha);
  expect(craft.closest('li')).toHaveAttribute('data-muted', 'false');

  const web = map.getByRole('button', { name: 'Web & mobile' });
  fireEvent.click(web);
  expect(web).toHaveAttribute('aria-expanded', 'true');
  expect(map.getByRole('link', { name: 'Selected work' })).toHaveAttribute('href', '#projects');
  fireEvent.keyDown(web, { key: 'Escape' });
  expect(web).toHaveAttribute('aria-expanded', 'false');
});

test('links skills to projects and gives writing and contact their own sections', () => {
  render(<App />);

  const background = within(screen.getByRole('region', { name: 'Background' }));
  expect(background.getAllByRole('heading', { name: 'Education' })).toHaveLength(1);
  expect(background.getByRole('heading', { name: 'Certification' })).toBeInTheDocument();
  const postgres = background.getByRole('button', { name: 'PostgreSQL' });
  fireEvent.click(postgres);
  expect(postgres).toHaveAttribute('aria-pressed', 'true');
  expect(background.getByRole('link', { name: 'UniPool' })).toHaveAttribute('href', '#unipool');
  expect(background.getByRole('link', { name: 'RMFPL Production' })).toHaveAttribute('href', '#rmfpl-production');
  fireEvent.click(postgres);
  expect(background.queryByRole('link', { name: 'UniPool' })).not.toBeInTheDocument();

  const writing = within(screen.getByRole('region', { name: 'Beyond Work' }));
  expect(writing.getAllByRole('listitem')).toHaveLength(4);
  const spiralMatrix = writing.getByRole('link', { name: /Spiral Matrix/ });
  expect(spiralMatrix).toHaveAttribute('href', 'https://medium.com/@eshitachokhani/spiral-matrix-6bbc3a0510b3');
  expect(spiralMatrix.querySelector('img')).toHaveAttribute('src', '/images/writing/spiral-matrix.png');
  expect(writing.getByRole('link', { name: 'Read on Medium' })).toHaveAttribute('href', 'https://medium.com/@eshitachokhani');
  expect(writing.getByRole('heading', { name: 'Community' })).toBeInTheDocument();
  const acm = writing.getByRole('article', { name: 'ACM-VIT' });
  expect(acm).toHaveTextContent('April 2023 – October 2025');
  expect(acm).toHaveTextContent('Hybrid Cryptic Hunt 2.0 and Codex Cryptum');
  const vinnovate = writing.getByRole('article', { name: 'Vinnovate IT' });
  expect(vinnovate).toHaveTextContent('May 2023 – January 2025');
  expect(vinnovate).toHaveTextContent('LinkedIn posts with the communications team');
  expect(writing.getByText(/I like making cards, solving jigsaws/)).toBeVisible();
  const contact = screen.getByRole('region', { name: 'Contact Me' });
  expect(contact.closest('.book-spread')).toBe(contact.closest('.portfolio-book').lastElementChild);
});

test('keeps selected work compact and opens one project demo at a time', () => {
  render(<App />);

  const production = screen.getByRole('article', { name: 'RMFPL Production' });
  const productionDetails = within(production).getByRole('button', { name: 'Details for RMFPL Production' });
  expect(productionDetails).toHaveAttribute('aria-expanded', 'false');
  expect(within(production).queryByRole('button', { name: 'Try an over-capacity entry' })).not.toBeInTheDocument();
  fireEvent.click(productionDetails);
  expect(productionDetails).toHaveAttribute('aria-expanded', 'true');
  expect(within(production).getByText(/Excel or PDF files/)).toBeVisible();
  fireEvent.click(within(production).getByRole('button', { name: 'Try an over-capacity entry' }));
  expect(within(production).getByRole('status')).toHaveTextContent('12 units over');
  fireEvent.click(within(production).getByRole('button', { name: 'Reset sample' }));
  expect(within(production).getByRole('status')).toHaveTextContent('28 units available');

  const chat = screen.getByRole('article', { name: 'Windows TCP Chat Server' });
  const chatDetails = within(chat).getByRole('button', { name: 'Details for Windows TCP Chat Server' });
  fireEvent.click(chatDetails);
  expect(productionDetails).toHaveAttribute('aria-expanded', 'false');
  expect(within(production).queryByRole('status')).not.toBeInTheDocument();
  fireEvent.click(within(chat).getByRole('button', { name: 'Play sample exchange' }));
  expect(within(chat).getByRole('status')).toHaveTextContent('One client connected');
  expect(within(chat).getByText('Hello, server.')).toBeVisible();

  const ride = screen.getByRole('article', { name: 'UniPool' });
  const rideDetails = within(ride).getByRole('button', { name: 'Details for UniPool' });
  fireEvent.click(rideDetails);
  expect(chatDetails).toHaveAttribute('aria-expanded', 'false');
  expect(within(ride).getByRole('heading', { name: 'My contribution' })).toBeVisible();
  const stack = within(ride).getByRole('list', { name: 'Team stack' });
  expect(stack).toHaveTextContent('Go · Go Fiber · GORM · PostgreSQL · SQL');
  expect(stack).toHaveTextContent('React · Next.js · Tailwind CSS');
  fireEvent.click(within(ride).getByRole('button', { name: 'Try sample booking' }));
  expect(within(ride).getByRole('status')).toHaveTextContent('Sample ride booked');
  fireEvent.click(within(ride).getByRole('button', { name: 'Reset ride' }));
  expect(within(ride).getByRole('status')).toHaveTextContent('1 seat available');
  fireEvent.click(rideDetails);
  expect(rideDetails).toHaveAttribute('aria-expanded', 'false');
});

test('opens the bookshelf and keeps every chapter readable while tracking the current one', async () => {
  const initialScroll = window.scrollY;
  const { unmount } = render(<App />);
  const opening = screen.getByRole('region', { name: 'Eshita Chokhani' });
  const stage = opening.querySelector('.opening-stage');
  const book = opening.nextElementSibling;
  const chapterNav = within(book).getByRole('navigation', { name: 'Book chapters' });
  const chapterSections = ['explore', 'projects', 'experience', 'about', 'beyond-work', 'contact'];
  Object.defineProperty(opening, 'offsetHeight', { value: 1000 });
  Object.defineProperty(stage, 'offsetHeight', { value: 500 });
  Object.defineProperty(book, 'clientWidth', { value: 900 });
  jest.spyOn(opening, 'getBoundingClientRect').mockImplementation(() => ({ top: -window.scrollY }));
  jest.spyOn(stage, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 1000 });
  jest.spyOn(stage.querySelector('.shelf-slot'), 'getBoundingClientRect').mockReturnValue({ left: 700, top: 250, height: 100 });
  chapterSections.forEach((id, index) => {
    jest.spyOn(book.querySelector(`#${id}`), 'getBoundingClientRect').mockImplementation(() => ({
      top: 1200 + index * 600 - window.scrollY,
      bottom: 1800 + index * 600 - window.scrollY,
    }));
  });

  async function scrollTo(position) {
    window.scrollY = position;
    fireEvent.scroll(window);
    await act(async () => {
      await new Promise((resolve) => window.requestAnimationFrame(resolve));
    });
  }

  try {
    await scrollTo(0);
    expect(opening).toHaveAttribute('data-opening-idle', 'true');
    expect(opening.style.getPropertyValue('--book-turn')).toBe('-90deg');
    expect(opening.style.getPropertyValue('--shelf-opacity')).toBe('1');
    expect(opening.style.getPropertyValue('--book-width')).toBe('71px');
    expect(opening.style.getPropertyValue('--puzzle-x')).toBe('56px');

    await scrollTo(160);
    expect(opening).toHaveAttribute('data-opening-idle', 'false');
    expect(parseFloat(opening.style.getPropertyValue('--book-turn'))).toBeGreaterThan(-90);
    expect(opening.style.getPropertyValue('--cover-turn')).toBe('0deg');

    await scrollTo(500);
    expect(opening.style.getPropertyValue('--cover-turn')).toBe('-180deg');
    expect(opening.style.getPropertyValue('--shelf-opacity')).toBe('0');
    expect(opening.style.getPropertyValue('--book-width')).toBe('450px');
    expect(opening.style.getPropertyValue('--book-x')).toBe('500px');
    expect(opening.style.getPropertyValue('--contents-opacity')).toBe('1');
    expect(opening.style.getPropertyValue('--puzzle-x')).toBe('0px');
    expect(within(chapterNav).getByRole('link', { name: 'Chapter 1: Get to know me' })).toHaveAttribute('aria-current', 'location');
    expect([...book.querySelectorAll('.book-spread')]).toHaveLength(6);
    expect([...book.querySelectorAll('.book-page')].every((page) => !page.hasAttribute('data-page-leaving') && !page.style.clipPath)).toBe(true);

    await scrollTo(1750);
    expect(within(chapterNav).getByRole('link', { name: 'Chapter 2: Selected work' })).toHaveAttribute('aria-current', 'location');
    expect(chapterNav.querySelector('[data-current-chapter-title]')).toHaveTextContent('Selected work');
    expect(within(chapterNav).getByRole('link', { name: 'Chapter 1: Get to know me' })).not.toHaveAttribute('aria-current');

    await scrollTo(3050);
    expect(within(chapterNav).getByRole('link', { name: 'Chapter 4: Background' })).toHaveAttribute('aria-current', 'location');
    expect([...book.querySelectorAll('.book-page')].every((page) => !page.hasAttribute('data-page-leaving') && !page.style.clipPath)).toBe(true);

    await scrollTo(3950);
    expect(within(chapterNav).getByRole('link', { name: 'Chapter 6: Contact Me' })).toHaveAttribute('aria-current', 'location');
    expect(chapterNav.querySelector('[data-current-chapter-title]')).toHaveTextContent('Contact Me');

    await scrollTo(0);
    expect(opening).toHaveAttribute('data-opening-idle', 'true');
    expect(opening.style.getPropertyValue('--book-turn')).toBe('-90deg');
    expect(within(chapterNav).getByRole('link', { name: 'Chapter 1: Get to know me' })).toHaveAttribute('aria-current', 'location');
  } finally {
    unmount();
    window.scrollY = initialScroll;
    jest.restoreAllMocks();
  }
});

test('keeps the shelves and chapter content static when reduced motion is enabled', () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });
  const initialUrl = window.location.href;
  try {
    render(<App />);
    const opening = screen.getByRole('region', { name: 'Eshita Chokhani' });
    expect(opening.style.getPropertyValue('--shelf-opacity')).toBe('1');
    expect(opening.style.getPropertyValue('--puzzle-x')).toBe('0px');
    const book = opening.nextElementSibling;
    expect([...book.querySelectorAll('.book-spread')].every((spread) => !spread.hasAttribute('data-turn'))).toBe(true);
    const firstChapter = screen.getByRole('region', { name: 'Get to know me' });
    firstChapter.scrollIntoView = jest.fn();
    fireEvent.click(within(opening).getByRole('button', { name: "Open Eshita Chokhani's portfolio book" }));
    expect(firstChapter.scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant' });
    expect(within(firstChapter).getByRole('heading', { name: 'Get to know me' })).toHaveFocus();
  } finally {
    window.history.replaceState(null, '', initialUrl);
    window.matchMedia = originalMatchMedia;
  }
});
