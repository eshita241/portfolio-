import Home from "./components/home";
import './App.css';
import Header from "./components/header";
import SocialLinks from "./components/SocialLink";
import Contact from "./components/Contact";
import About from "./components/about";
import ProjectSection from "./components/ProjectSection";
import Experience from "./components/Experience";



function App() {
  return (
    <div className="min-h-screen bg-black [overflow-wrap:anywhere]">
      <Header />
      <div className="fixed inset-y-0 left-0 hidden w-20 xl:block">
        <SocialLinks />
      </div>
      <main>
        <Home />
        <About />
        <Experience />
        <ProjectSection />
        <Contact />
      </main>
      <footer className="flex flex-wrap items-center justify-center px-4 pb-4 text-center text-white">
        Made with <img src="/images/shape.png" width={27} alt="heart" /> by Eshita
      </footer>
    </div>
  );
}

export default App;
