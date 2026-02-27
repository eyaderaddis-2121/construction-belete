import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <Navbar 
        onPortalClick={() => setView('dashboard')} 
        onLogoClick={() => setView('landing')}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />
      <main className="dark:bg-brand-dark transition-colors duration-300">
        {view === 'landing' ? (
          <>
            <Hero />
            <About />
            <Services />
            <Projects />
            <Testimonials />
            <Contact />
          </>
        ) : (
          <Dashboard />
        )}
      </main>
      <Footer />
    </div>
  );
}
