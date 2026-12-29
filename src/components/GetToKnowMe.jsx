import React from 'react';
import PortfolioMap from './PortfolioMap';

export default function GetToKnowMe() {
  return (
    <section className="personal-page" id="explore" aria-labelledby="know-me-title">
      <header className="personal-intro">
        <h2 id="know-me-title" tabIndex={-1}>Get to know me</h2>
        <p>I’m a software engineer at Thermo Fisher Scientific, where I build tools that help engineering teams deliver software.</p>
        <p>I like figuring out where a workflow gets in people’s way. That’s led me to design microservices, automate engineering tasks, and build software for shop-floor teams.</p>
      </header>
      <PortfolioMap />
    </section>
  );
}
