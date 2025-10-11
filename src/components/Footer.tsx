import React from 'react';
import { Github, Linkedin, Phone, Mail, Heart, ArrowUp, Code, Palette, Database } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    { icon: Code, title: 'Web Development', desc: 'Modern responsive websites' },
    { icon: Database, title: 'C Programming', desc: 'System-level solutions' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Beautiful user experiences' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-black relative overflow-hidden ">

        {/* Bottom Section */}
        <div className="py-8">
          <div className="flex flex-col lg:flex-row justify-around items-center space-y-6 lg:space-y-0">
            {/* Social Links with preserved hover animations */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm font-medium">Connect:</span>
              <div className="flex space-x-4">
                <a 
                  href="https://github.com/arpitshukla267" 
                  className="w-12 h-12 bg-black border-2 border-white/20 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:border-white transition-all duration-500 hover:scale-125 hover:rotate-12 group"
                  aria-label="GitHub"
                >
                  <Github size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/arpit-shukla-9a8b54358/" 
                  className="w-12 h-12 bg-black border-2 border-white/20 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:border-white transition-all duration-500 hover:scale-125 hover:rotate-12 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
                {/* <a 
                  href="#" 
                  className="w-12 h-12 bg-black border-2 border-white/20 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:border-white transition-all duration-500 hover:scale-125 hover:rotate-12 group"
                  aria-label="Twitter"
                >
                  <Twitter size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a> */}
                <a 
                  href="shuklaarpit440@gmail.com" 
                  className="w-12 h-12 bg-black border-2 border-white/20 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:border-white transition-all duration-500 hover:scale-125 hover:rotate-12 group"
                  aria-label="Email"
                >
                  <Mail size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a 
                  href="tel:+916393818467"
                  className="w-12 h-12 bg-black border-2 border-white/20 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:border-white transition-all duration-500 hover:scale-125 hover:rotate-12 group"
                  aria-label="Email"
                >
                  <Phone size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex flex-row flex-wrap mx-[-7px] md:mx-0 items-center space-x-2 md:space-x-4 text-gray-500 text-sm">
              {/* <p className="flex flex-row  items-center">
                Made with <Heart size={14} className="mx-2 text-red-500 animate-pulse" /> by Arpit
              </p> */}
              {/* <span className="hidden md:block">•</span> */}
              <p>&copy; {currentYear} Arpit Shukla. All rights reserved</p>
            </div>

            {/* Back to Top Button */}
            {/* <button 
              onClick={scrollToTop}
              className="group flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/20 rounded-lg text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 hover:scale-105"
            >
              <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform duration-300" />
              <span className="text-sm font-medium">Back to Top</span>
            </button> */}
          </div>
        </div>

        {/* Decorative Bottom Line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-50"></div>
    </footer>
  );
};

export default Footer;