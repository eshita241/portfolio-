import React, { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiFeather, FiMenu, FiX } from 'react-icons/fi';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact', className: 'mobile-contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick, true);
    return () => document.removeEventListener('click', handleOutsideClick, true);
  }, [isOpen]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false);
      toggleRef.current?.focus();
    }
  };

  return (
    <header className="site-header">
      <div className="header-identity">
        <a className="site-brand" href="#home" aria-label="Eshita Chokhani, home">
          <FiFeather aria-hidden="true" />
        </a>
        <span className="header-location">Based in India</span>
      </div>
      <nav ref={navRef} aria-label="Main navigation" onKeyDown={handleKeyDown}>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="main-navigation-links"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <ul id="main-navigation-links" className="site-nav" data-open={isOpen}>
          {links.map(({ name, href, className }) => (
            <li key={href} className={className}>
              <a href={href} onClick={() => setIsOpen(false)}>{name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="header-contact" href="#contact">
        Get in touch <FiArrowUpRight aria-hidden="true" />
      </a>
    </header>
  );
}
