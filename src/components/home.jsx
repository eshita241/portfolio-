import React from 'react';

export default function Home() {
  return (
    <section className="intro" id="home" aria-labelledby="intro-title">
      <div className="intro-topline"><span>Personal field notes</span><span className="intro-rule" /><span>01 / 05</span></div>
      <div className="intro-grid">
        <div className="intro-copy">
          <h1 id="intro-title">Hi, I’m<br /><span>Eshita.</span></h1>
          <p className="intro-tagline">Software engineer. Curious builder.</p>
          <p className="intro-description">I enjoy understanding the problem behind the brief and building solutions that are useful to people.</p>
          <a className="intro-link" href="#about">Discover more <span aria-hidden="true">↗</span></a>
        </div>
        <div className="portrait-collage">
          <div className="portrait-grid" aria-hidden="true" />
          <figure className="portrait-card"><img src="/images/my_image.jpg" alt="Eshita Chokhani" /><figcaption>A little curiosity goes a long way.</figcaption></figure>
          <span className="collage-note" aria-hidden="true">building · learning · exploring</span>
        </div>
      </div>
    </section>
  );
}
