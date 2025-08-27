import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import AnimatedText from './ui/AnimatedText';
import Vortex from './ui/vortex';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(150);

  // ✨ Updated roles
  const roles = [
    'Full-Stack Developer',
    'Open-Source Contributor',
    'Tech Explorer',
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[currentRoleIndex];

      if (isDeleting) {
        setCurrentText(currentRole.substring(0, currentText.length - 1));
        setTypeSpeed(75);
      } else {
        setCurrentText(currentRole.substring(0, currentText.length + 1));
        setTypeSpeed(150);
      }

      if (!isDeleting && currentText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typeSpeed, roles]);

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden flex items-center"
    >
      {/* 🌌 Vortex Background */}
      <Vortex containerClassName=" h-[100vh]" />

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Name */}
          <div className="mb-8">
            <p
              className={`text-5xl z-[999] md:text-6xl font-black mb-4 transition-all duration-1000 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                background:
                  'linear-gradient(135deg, #ffffff 0%, #60a5fa 50%, #a855f7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 0 30px rgba(168, 85, 247, 0.3)',
              }}
            >
              <AnimatedText text="Arpit" />
            </p>

            {/* Hello pill */}
            <div
              className={`relative inline-flex items-center justify-center mb-6 h-[36.5px] rounded-full overflow-hidden transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="absolute top-[50%] w-[-2px]  h-4 px-5 inset-2 z-0  backdrop:blur-md blur-sm rotate-ring opacity-40 shadow-md rounded-full"></div>
              <span
                className="relative z-10 inline-block px-6 pt-[6px] pb-[4px] text-base font-semibold whitespace-nowrap rounded-full bg-neutral-900/70 text-neutral-100 overflow-hidden"
                style={{
                  fontFamily: '',
                  backdropFilter: 'blur(20px)',
                  wordSpacing: '1px',
                }}
              >
                A Full Stack Developer
              </span>
            </div>

            {/* Paragraph */}
            <div className="items-center justify-center px-4">
              <p
                className={`text-xs leading-5 lg:text-xl lg:story-script-regular poppins-extralight-italic transition-all duration-700 ease-in-out transform ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                I’m passionate about building modern web applications, exploring
                new technologies, and contributing to the developer community.
                With a strong focus on clean design and performance, I love
                transforming ideas into scalable and impactful digital
                experiences.
              </p>
            </div>
          </div>
          
          {/* Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-6 transition-all duration-1000 delay-500 mt-12 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <a
              href="#projects"
              className="group relative lg:px-8 px-7 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span className="lg:text-md text-sm">View My Work</span>
              </span>
            </a>

            <a
              href="#contact"
              className="group relative lg:px-8 px-4 py-3 border-2 border-white text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Mail size={18} />
                <span className="lg:text-md text-sm">Get In Touch</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-700 ${
          isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-5'
        }`}
      >
        <a
          href="#about"
          className="flex flex-col items-center text-gray-400 hover:text-purple-400 transition-colors duration-300 animate-bounce-gentle"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ChevronDown size={24} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
