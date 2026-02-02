import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import AboutSection from './sections/AboutSection';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#FDFAF6] dark:bg-[#0e0e12] text-[#1a1a2e] dark:text-[#e8e6e3] transition-colors duration-500">
        <Header />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <AboutSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
