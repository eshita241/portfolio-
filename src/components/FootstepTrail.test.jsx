import { act, fireEvent, render } from '@testing-library/react';
import FootstepTrail from './FootstepTrail';

test('paces alternating footprints, crosses between sections, and removes faded prints', () => {
  jest.useFakeTimers();
  const initialScroll = window.scrollY;
  const padding = { padding: '44px 20px' };
  const { container, unmount } = render(
    <main>
      <FootstepTrail />
      <section style={padding} />
      <section style={padding} />
    </main>
  );
  const trail = container.querySelector('.footstep-trail');
  const [firstSection, secondSection] = container.querySelectorAll('section');
  jest.spyOn(secondSection, 'offsetTop', 'get').mockReturnValue(900);
  jest.spyOn(firstSection, 'offsetHeight', 'get').mockReturnValue(500);
  jest.spyOn(secondSection, 'offsetHeight', 'get').mockReturnValue(500);
  jest.spyOn(trail, 'clientWidth', 'get').mockReturnValue(800);
  jest.spyOn(trail, 'clientHeight', 'get').mockReturnValue(2000);
  jest.spyOn(trail, 'getBoundingClientRect').mockImplementation(() => ({
    top: -window.scrollY,
    height: 2000,
  }));

  function scrollTo(y) {
    window.scrollY = y;
    fireEvent.scroll(window);
    act(() => jest.advanceTimersByTime(20));
  }

  try {
    scrollTo(initialScroll);
    expect(trail).toBeEmptyDOMElement();

    scrollTo(initialScroll + 12);
    const first = trail.firstElementChild;
    expect(first).toHaveAttribute('data-left', 'true');
    expect(first.style.getPropertyValue('--foot-heading')).toBe('180deg');
    const initialTop = first.style.top;

    scrollTo(initialScroll + 62);
    expect(trail.children).toHaveLength(1);

    act(() => jest.advanceTimersByTime(210));
    scrollTo(initialScroll + 70);
    expect(trail.children).toHaveLength(2);
    expect(trail.lastElementChild).toHaveAttribute('data-left', 'false');
    expect(first.style.top).toBe(initialTop);

    fireEvent.animationEnd(first);
    expect(trail.children).toHaveLength(1);
    fireEvent.animationEnd(trail.lastElementChild);
    expect(trail).toBeEmptyDOMElement();
    act(() => jest.advanceTimersByTime(210));
    expect(trail).toBeEmptyDOMElement();

    scrollTo(initialScroll + 310);
    const crossing = trail.lastElementChild;
    expect(parseFloat(crossing.style.left)).toBeGreaterThan(100);
    expect(parseFloat(crossing.style.left)).toBeLessThan(700);
    expect(parseFloat(crossing.style.getPropertyValue('--foot-heading'))).toBeLessThan(100);

    act(() => jest.advanceTimersByTime(210));
    scrollTo(initialScroll + 600);
    expect(parseFloat(trail.lastElementChild.style.left)).toBeGreaterThan(780);
  } finally {
    unmount();
    window.scrollY = initialScroll;
    jest.restoreAllMocks();
    jest.useRealTimers();
  }
});
