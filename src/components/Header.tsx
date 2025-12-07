import React, { useState, useEffect } from 'react';
import { Home, User, Briefcase, Phone, Menu, X, ChevronRight } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside or on escape key
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setIsMenuOpen(false);
      }
    } else {
        setIsMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-black py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container marcellus-regular mx-auto px-6 flex justify-between items-center">
            {/* Logo */}
          <a
            href="/"
            className="text-xl marcellus-sc-regular text-white hover:text-purple-400 transition-colors duration-300 relative z-50"
            style={{ letterSpacing: '1px' }}
          >
            A
            <span className='text-lg'>RPIT</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex marcellus-sc-regular items-center space-x-0">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`
                  relative px-10 py-0 overflow-hidden font-medium group focus:outline-none focus:ring-0
                  ${index < navLinks.length - 1 ? "border-r-2 border-white" : ""}
                `}
              >
                <span className="block text-gray-300 transition-all duration-300 group-hover:-translate-y-16">
                  {link.name}
                </span>
                <span className="absolute left-0 top-full text-center block w-full bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent transition-all duration-300 group-hover:top-0">
                  {link.name}
                </span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-white hover:text-purple-400 transition-colors duration-300 relative z-50 focus:outline-none bg-black/50 rounded-full backdrop-blur-md border border-white/10"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* =========================================
          MOBILE MENU (Compact Card Slider)
         ========================================= */}
      <div
        className={`fixed top-0 left-0 w-full z-40 backdrop-blur-xl bg-black/50 md:hidden flex flex-col pt-20 px-4 pb-6 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        {/* Background Blur only for the dropdown area */}
        <div className="absolute inset-0  shadow-2xl rounded-b-3xl border-b border-white/10" />

        <div className="relative flex flex-col space-y-3 z-50">
            {navLinks.map((link, index) => (
                <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`
                        block w-full bg-white/5 backdrop-blur-3xl border border-white/5 rounded-xl p-3 
                        flex items-center justify-between group 
                        transform transition-all duration-300 ease-out
                        hover:bg-white/10 hover:border-purple-500/30 active:scale-95
                        ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}
                    `}
                    style={{ transitionDelay: `${index * 50}ms` }}
                >
                    <div className="flex items-center space-x-3">
                        {/* <div className="p-2 bg-black/40 rounded-lg text-purple-400 group-hover:text-white group-hover:bg-purple-500/20 transition-colors duration-300">
                            {link.icon}
                        </div> */}
                        <span className="text-sm font-bold text-purple-400 marcellus-sc-regular tracking-wide">{link.name}</span>
                    </div>
                    <ChevronRight size={16} className="text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-300" />
                </a>
            ))}
        </div>
        
        {/* Click outside closer (invisible layer below) */}
        {isMenuOpen && (
            <div 
                className="fixed inset-0 top-[350px] z-30" 
                onClick={() => setIsMenuOpen(false)}
            />
        )}
      </div>
    </>
  );
};

export default Header;