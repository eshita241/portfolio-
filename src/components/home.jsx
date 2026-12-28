import React from 'react';
import { FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { FaMediumM } from 'react-icons/fa';

export default function Home() {
  return (
    <section className="intro" id="home" aria-labelledby="intro-title">
      <div className="intro-identity">
        <div className="botanical-stamp" aria-hidden="true" />
        <div>
          <p className="intro-greeting">Hi, I’m</p>
          <h1 id="intro-title">Eshita <span>Chokhani</span></h1>
        </div>
      </div>
      <div className="intro-copy">
        <p>I build cool things - and I make sure they matter.</p>
        <p className="intro-summary">I like making complicated workflows simpler and building software people can rely on.</p>
        <div className="intro-links">
          <a className="text-link" href="#about">
            Discover more <FiArrowUpRight aria-hidden="true" />
          </a>
          <a className="text-link" href="https://medium.com/@eshitachokhani" target="_blank" rel="noopener noreferrer">
            <FaMediumM aria-hidden="true" /> My blog
          </a>
          <a className="text-link" href={`${process.env.PUBLIC_URL}/assets/Eshita_Chokhani_Resume.pdf`} target="_blank" rel="noopener noreferrer">
            <FiFileText aria-hidden="true" /> Résumé
          </a>
        </div>
      </div>
    </section>
  );
}
