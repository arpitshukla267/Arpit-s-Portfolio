import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Collaborate from "./components/Collaborate";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DynamicCursor from "./components/DynamicCursor";
import LoadingSpinner from "./components/ui/LoadingSpinner";

import "./styles/animations.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const start = Date.now();

    const onLoad = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 3000 - elapsed);
      const t = setTimeout(() => setLoading(false), remaining);
      return () => clearTimeout(t);
    };

    window.addEventListener("load", onLoad);

    const fallback = setTimeout(() => setLoading(false), 5000);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-black text-white max-w-screen relative">
        {loading && <LoadingSpinner />}
        <DynamicCursor />
        <Header />

        <Routes>
          {/* Main Portfolio Page */}
          <Route
            path="/"
            element={
              <main>
                <Hero />
                <About />
                <Projects />
                <Collaborate />
                <Footer />
              </main>
            }
          />

          {/* Contact Page */}
          <Route
            path="/contact"
            element={
              <main>
                <Contact />
              </main>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
