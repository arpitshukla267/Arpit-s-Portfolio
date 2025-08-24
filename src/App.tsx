import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DynamicCursor from './components/DynamicCursor';
import './styles/animations.css';

function App() {
  return (
    <div className="min-h-screen bg-black text-white max-w-screen">
      <DynamicCursor />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;








































































//Developed By - Arpit Shukla