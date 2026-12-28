import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

export default function Home() {
  return (
    <section className="intro" id="home" aria-labelledby="intro-title">
      <div className="intro-identity">
        <div className="botanical-stamp" aria-hidden="true" />
        <div>
          <p className="intro-greeting">Hi, I’m</p>
          <h1 id="intro-title">Eshita<span className="sr-only"> Chokhani</span></h1>
        </div>
      </div>
      <div className="intro-copy">
        <p>Software engineer.<br />I build web apps and backend services.</p>
        <a className="text-link" href="#about">
          Discover more <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
