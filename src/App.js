import React, { useEffect, useRef } from 'react';
import './App.css';
import Header from './components/header';
import Home from './components/home';
import About from './components/about';
import Organizations from './components/Organizations';
import ProjectSection from './components/ProjectSection';
import Contact from './components/Contact';

function WinterScene() {
  return <div className="winter-scene" aria-hidden="true"><div className="floating-petals">{Array.from({ length: 7 }, (_, index) => <span className={`floating-petal floating-petal-${index + 1}`} key={index} />)}</div><div className="winter-parallax"><div className="winter-flurry">{Array.from({ length: 12 }, (_, index) => <span className={`winter-flake winter-flake-${index + 1}`} key={index} />)}</div></div></div>;
}

function App() {
  const shellRef = useRef(null);
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function update() {
      frame = 0;
      if (!shellRef.current || reducedMotion.matches) return;
      shellRef.current.querySelectorAll('.season-section').forEach(section => {
        const bounds = section.getBoundingClientRect();
        const offset = Math.max(-110, Math.min(110, (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) * 0.15));
        section.style.setProperty('--scenery-offset', `${offset}px`);
        const snow = section.querySelector('.winter-scene');
        if (snow) snow.style.setProperty('--winter-offset', `${offset * 0.65}px`);
      });
    }
    function scheduleUpdate() { if (!frame) frame = window.requestAnimationFrame(update); }
    function handleMotionChange() {
      if (reducedMotion.matches && shellRef.current) {
        shellRef.current.querySelectorAll('.season-section').forEach(section => {
          section.style.removeProperty('--scenery-offset');
          const snow = section.querySelector('.winter-scene');
          if (snow) snow.style.removeProperty('--winter-offset');
        });
      } else { scheduleUpdate(); }
    }
    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    reducedMotion.addEventListener('change', handleMotionChange);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      reducedMotion.removeEventListener('change', handleMotionChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  const winterScene = <WinterScene />;
  const seasonClass = 'season-section season-winter';
  return <main ref={shellRef} className="site-shell" data-season="winter"><div className="intro-frame">
    <div className={`${seasonClass} season-home`}>{winterScene}<Header /><Home /></div>
    <div className={`${seasonClass} season-about`}>{winterScene}<About /></div>
    <div className={`${seasonClass} season-experience`}>{winterScene}<Organizations /></div>
    <div className={`${seasonClass} season-work`}>{winterScene}<ProjectSection /></div>
    <div className={`${seasonClass} season-contact`}>{winterScene}<Contact /><footer className="site-footer"><span>© {new Date().getFullYear()} Eshita Chokhani</span><a href="#home">Back to top ↑</a></footer></div>
  </div></main>;
}
export default App;
