import React from "react";
import "./main.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ProblemSolving from "./components/ProblemSolving";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingAI from "./components/FloatingAI";

const App: React.FC = () => {
  return (
    <div className="portfolio">
      <Navbar />
      <main className="main-content">
        <Hero />
        <About />
        <ProblemSolving />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <FloatingAI />
    </div>
  );
};

export default App;
