import React from 'react';
import './App.css';
import Header from './components/header';
import Home from './components/home';
import PortfolioBook from './components/PortfolioBook';

export default function App() {
  return (
    <div className="site-shell">
      <div className="site-paper">
        <a className="skip-link" href="#home">Skip to content</a>
        <Header />
        <main className="content">
          <Home />
          <PortfolioBook />
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Eshita Chokhani</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </div>
  );
}
