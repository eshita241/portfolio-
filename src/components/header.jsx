import React from 'react';
import { FiArrowUpRight, FiFeather } from 'react-icons/fi';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Work', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'About', href: '#about' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-identity">
        <a className="site-brand" href="#home" aria-label="Eshita Chokhani, home">
          <FiFeather aria-hidden="true" />
        </a>
        <span className="header-location">Based in India</span>
      </div>
      <nav aria-label="Main navigation">
        <ul className="site-nav">
          {links.map(({ name, href }) => (
            <li key={href}><a href={href}>{name}</a></li>
          ))}
        </ul>
      </nav>
      <a className="header-contact" href="#contact">
        Get in touch <FiArrowUpRight aria-hidden="true" />
      </a>
    </header>
  );
}
