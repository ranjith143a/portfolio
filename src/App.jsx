
import React from "react";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar";
import Contact from "./components/contact";
import Skills from "./components/Skills";
import Project from "./components/Project";

import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground relative selection:bg-accent/30 selection:text-white">
      <Navbar />

      <main>
        <Hero />
        <Skills />
        <Project />
        <Contact />
        
      </main>

      <Footer />
    </div>
  );
}
