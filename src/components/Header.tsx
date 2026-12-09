import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Download } from "lucide-react";
import PWAInstallButton, { usePWAInstall } from "./PWAInstallButton";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { canInstall, isInstalling, install } = usePWAInstall();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when clicking outside or on escape key
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "/contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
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

  const handleMobileInstall = () => {
    // Call install first so the prompt opens inside the click gesture
    install();
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "bg-black py-3" : "bg-transparent py-4"
        }`}
      >
        <div className="container marcellus-regular mx-auto px-6 flex justify-between items-center gap-2">
          {/* Logo */}
          <a
            href="/"
            className="
              text-xl marcellus-sc-regular text-white
              hover:text-purple-400
              transition-colors duration-300
              relative z-50
              outline-none
              focus:outline-none
              focus:ring-0
              focus-visible:outline-none
              focus-visible:ring-0
            "
            style={{ letterSpacing: "1px" }}
          >
            A<span className="text-lg">RPIT</span>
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

          {/* Desktop only: on mobile, Install lives inside the hamburger menu */}
          <div className="hidden md:block">
            <PWAInstallButton />
          </div>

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
        className={`fixed top-0 left-0 w-full z-40 md:hidden flex flex-col pt-20 px-4 pb-6 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`} //backdrop-blur-xs bg-black/50
        style={{ transitionDelay: isMenuOpen ? "0s" : "1.6s" }} // Wait for items to exit (approx 1.5s) before fading bg
      >
        {/* Background Blur only for the dropdown area */}
        <div className="absolute inset-0 rounded-b-3xl" />

        <div className="relative flex flex-col space-y-1 z-50">
          <AnimatePresence>
            {isMenuOpen &&
              navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: "-100%" }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: index * 0.1, // Faster entrance
                      duration: 0.5,
                      ease: "easeOut",
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: "-100%",
                    transition: {
                      delay: (navLinks.length - 1 - index) * 0.05, // Slower sequence (approx 1.2s total wait for top item)
                      duration: 0.2,
                      ease: "easeInOut", // Smoother easing
                    },
                  }}
                  className={`
                            block w-full bg-white/5 backdrop-blur-3xl border border-white/5 rounded-xl p-3 
                            flex items-center justify-between group 
                            transform transition-colors duration-300
                            hover:bg-white/10 hover:border-purple-500/30 active:scale-95
                        `}
                  style={{
                    zIndex: navLinks.length - index,
                    position: "relative",
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-md font-bold text-purple-400 marcellus-sc-regular tracking-wide">
                      {link.name}
                    </span>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-300"
                  />
                </motion.a>
              ))}

            {/* Install App (mobile) - same card style as the other menu items */}
            {isMenuOpen && canInstall && (
              <motion.button
                key="install-app"
                type="button"
                onClick={handleMobileInstall}
                disabled={isInstalling}
                aria-label="Install app"
                initial={{ opacity: 0, y: "-100%" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: navLinks.length * 0.1,
                    duration: 0.5,
                    ease: "easeOut",
                  },
                }}
                exit={{
                  opacity: 0,
                  y: "-100%",
                  transition: {
                    delay: 0,
                    duration: 0.2,
                    ease: "easeInOut",
                  },
                }}
                className={`
                            w-full bg-white/5 backdrop-blur-3xl border border-white/5 rounded-xl p-3 
                            flex items-center justify-between group text-left
                            transform transition-colors duration-300
                            hover:bg-white/10 hover:border-purple-500/30 active:scale-95
                            disabled:opacity-60 disabled:pointer-events-none
                        `}
                style={{ zIndex: 0, position: "relative" }}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-md font-bold text-purple-400 marcellus-sc-regular tracking-wide">
                    Install App
                  </span>
                </div>
                <Download
                  size={16}
                  className="text-gray-600 group-hover:text-purple-400 group-hover:translate-y-0.5 transition-all duration-300"
                />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Click outside closer (invisible layer below) */}
        {isMenuOpen && (
          <div
            className={`fixed inset-0 z-30 ${canInstall ? "top-[400px]" : "top-[350px]"}`}
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </div>
    </>
  );
};

export default Header;
