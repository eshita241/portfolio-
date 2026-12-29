import React, { useEffect, useRef, useState } from 'react';

const minimumStepInterval = 200;
const restartInterval = 450;
const printMargin = 15;

function measureRoute(trail) {
  const sections = [...trail.parentElement.children].filter((child) => child.matches('section, .book-spread'));
  const padding = window.getComputedStyle(sections[0].querySelector('section') || sections[0]);
  const gutter = parseFloat(padding.paddingLeft);
  const crossingRoom = parseFloat(padding.paddingTop) - printMargin;
  const left = gutter / 2;
  const right = trail.clientWidth - left;
  let x = left;
  let y = printMargin;
  let scrollStart = y;
  const segments = [];

  function addSegment(endX, endY, scrollEnd = endY) {
    const dx = endX - x;
    const dy = endY - y;
    const length = Math.hypot(dx, dy);
    segments.push({ x, y, dx, dy, length, scrollStart, scrollEnd });
    x = endX;
    y = endY;
    scrollStart = scrollEnd;
  }

  sections.slice(1).forEach((section, index) => {
    const boundary = section.offsetTop;
    // Spread the crossing over more scroll distance while the prints stay in the gap.
    const scrollRoom = Math.max(crossingRoom, Math.min(180, sections[index].offsetHeight * 0.36, section.offsetHeight * 0.36));
    addSegment(x, boundary - crossingRoom, boundary - scrollRoom);
    addSegment(x === left ? right : left, boundary + crossingRoom, boundary + scrollRoom);
  });
  addSegment(x, trail.clientHeight - printMargin);
  return { segments, gutter };
}

export default function FootstepTrail() {
  const trailRef = useRef(null);
  const [prints, setPrints] = useState([]);

  useEffect(() => {
    const trail = trailRef.current;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let frame;
    let lastScroll = window.scrollY;
    let lastStepScroll = lastScroll;
    let lastDirection = 0;
    let lastStepTime = -Infinity;
    let nextId = 0;
    let route;

    function resetTrail() {
      route = undefined;
      lastScroll = window.scrollY;
      lastStepTime = -Infinity;
      setPrints([]);
    }

    function drawFootsteps(time) {
      frame = undefined;
      const scroll = window.scrollY;
      const direction = Math.sign(scroll - lastScroll);
      lastScroll = scroll;
      const elapsed = time - lastStepTime;
      if (!direction || reducedMotion?.matches || elapsed < minimumStepInterval) return;

      const narrow = window.innerWidth <= 660;
      const stride = narrow ? 24 : 34;
      if (elapsed < restartInterval && direction === lastDirection && Math.abs(scroll - lastStepScroll) < stride) return;

      route ??= measureRoute(trail);
      const guideY = window.innerHeight * 0.65 - trail.getBoundingClientRect().top;
      const segment = route.segments.find(({ scrollStart, scrollEnd }) => guideY >= scrollStart && guideY < scrollEnd);
      if (!segment) return;

      const progress = (guideY - segment.scrollStart) / (segment.scrollEnd - segment.scrollStart);
      const id = nextId++;
      const leftFoot = id % 2 === 0;
      const offset = Math.min(4, route.gutter * 0.12) * (leftFoot ? -1 : 1) * direction;
      const left = segment.x + progress * segment.dx + offset * segment.dy / segment.length;
      const top = segment.y + progress * segment.dy - offset * segment.dx / segment.length;
      const heading = Math.atan2(segment.dx * direction, -segment.dy * direction) * 180 / Math.PI;
      lastStepTime = time;
      lastStepScroll = scroll;
      lastDirection = direction;
      const limit = narrow ? 4 : 6;
      setPrints((current) => [...current, { id, left, top, heading, leftFoot }].slice(-limit));
    }

    function handleScroll() {
      if (frame === undefined && !reducedMotion?.matches) {
        frame = window.requestAnimationFrame(drawFootsteps);
      }
    }

    const resizeObserver = typeof ResizeObserver === 'function' && new ResizeObserver(resetTrail);
    if (resizeObserver) {
      for (const child of trail.parentElement.children) resizeObserver.observe(child);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    reducedMotion?.addEventListener?.('change', resetTrail);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      reducedMotion?.removeEventListener?.('change', resetTrail);
      if (resizeObserver) resizeObserver.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={trailRef} className="footstep-trail" aria-hidden="true">
      {prints.map(({ id, left, top, heading, leftFoot }) => (
        <svg
          key={id}
          className="footstep-print"
          style={{ left, top, '--foot-heading': `${heading}deg` }}
          data-left={leftFoot}
          viewBox="0 0 14 24"
          onAnimationEnd={() => setPrints((current) => current.filter((print) => print.id !== id))}
        >
          <path d="M7.1 1.3c3.5-.7 6.1 2.3 5.6 6.3-.3 2.5-1.8 5.6-3.4 7.1-1.4 1.3-4.1 1.3-5.3-.3C1.8 11.9.9 7.1 2.5 4.5c1-1.7 2.9-2.9 4.6-3.2Z" />
          <path d="M4.7 17.6c1.4-.5 3.3-.3 4.5.2l.2 4.1c-1 1.2-4.7 1.2-5.6 0l.9-4.3Z" />
        </svg>
      ))}
    </div>
  );
}
