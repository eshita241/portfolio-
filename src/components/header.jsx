import React from 'react';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Work', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  return (
    <header className="site-header">
      <a className="site-brand" href="#home">eshita chokhani</a>
      <nav aria-label="Main navigation">
        <ul className="site-nav">{links.map(({ name, href }) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
      </nav>
    </header>
  );
}
