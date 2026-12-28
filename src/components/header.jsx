import React, { useEffect, useRef, useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';
import logo from './logo.png';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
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
    <header>
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="pointer-events-none fixed right-3 top-3 z-50 w-48 max-w-[calc(100%-1.5rem)] md:inset-x-3 md:top-6 md:mx-auto md:w-auto md:max-w-[32.5rem] md:rounded-full md:bg-grey md:bg-opacity-80 md:px-2 md:py-1.5 md:shadow-lg md:backdrop-blur-sm"
        onKeyDown={handleKeyDown}
      >
        <button
          ref={toggleRef}
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="main-navigation-links"
          className="pointer-events-auto ml-auto flex h-11 w-11 items-center justify-center rounded-full bg-grey text-lg text-white shadow-lg hover:bg-dark_green focus-visible:outline focus-visible:outline-2 focus-visible:outline-green md:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
        <ul
          id="main-navigation-links"
          className={`pointer-events-auto mt-2 max-h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-y-auto rounded-xl bg-grey p-2 shadow-lg md:mt-0 md:flex md:max-h-none md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-x-3 md:overflow-visible md:bg-grey/0 md:p-0 md:shadow-none ${isOpen ? 'flex' : 'hidden'}`}
        >
          {links.map(({ name, href }) => (
            <li key={href}>
              <a href={href} onClick={() => setIsOpen(false)} className="block rounded-lg px-3 py-2.5 font-mono text-sm font-medium text-white transition hover:bg-text2 hover:text-black md:rounded-full md:py-2 md:text-center md:text-text2">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a href="#home" aria-label="Back to home" className="fixed bottom-5 right-5 z-40 hidden xl:block">
        <img src={logo} alt="" className="h-10 w-auto" />
      </a>
    </header>
  );
}
