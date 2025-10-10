import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DynamicCursor from './components/DynamicCursor';
import LoadingSpinner from './components/ui/LoadingSpinner';
import './styles/animations.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const start = Date.now();

    const onLoad = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 3000 - elapsed); // ensure at least 5s visible
      // wait remaining time then hide
      const t = setTimeout(() => setLoading(false), remaining);
      // clear this timeout on cleanup if needed
      return () => clearTimeout(t);
    };

    window.addEventListener('load', onLoad);

    // fallback: ensure spinner removed after 5s even if load never fired
    const fallback = setTimeout(() => setLoading(false), 5000);

    return () => {
      window.removeEventListener('load', onLoad);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white max-w-screen relative">
      {loading && <LoadingSpinner />}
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