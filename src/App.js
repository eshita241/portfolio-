import React from 'react';
import './App.css';
import Header from './components/header';
import Home from './components/home';
import About from './components/about';
import Experience from './components/Experience';
import ProjectSection, { FeaturedWork } from './components/ProjectSection';
import Contact from './components/Contact';
import FootstepTrail from './components/FootstepTrail';

const landscape = `url("${process.env.PUBLIC_URL}/images/portfolio-landscape.jpg")`;

export default function App() {
  return (
    <div className="site-shell" style={{ '--landscape': landscape }}>
      <div className="site-paper">
        <a className="skip-link" href="#home">Skip to content</a>
        <Header />
        <main className="content">
          <FootstepTrail />
          <Home />
          <FeaturedWork />
          <About />
          <Experience />
          <ProjectSection />
          <Contact />
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Eshita Chokhani</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </div>
  );
}
