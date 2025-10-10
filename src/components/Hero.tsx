"use client";
import React, { useEffect, useState } from "react";
import { ChevronDown, Mail } from "lucide-react";
import AnimatedText from "./ui/AnimatedText";
import Starfield from "./ui/Starfield"; // ✅ star background
import { Vortex } from "./ui/vortex";

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(150);

  const roles = ["Full-Stack Developer", "Open-Source Contributor", "Tech Explorer"];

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
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typeSpeed, roles]);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">
      {/* 🌌 Starfield Background */}
      <Starfield />

      {/* 🌈 Animated Glow Divs */}
      {/* <div className="absolute inset-0 -z-0">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-500 opacity-30 rounded-full blur-3xl animate-pulse-gentle" />
        <div className="absolute bottom-32 right-1 w-96 h-96 bg-pink-800 opacity-25 rounded-full blur-3xl animate-pulse-gentle" />
        <div className="absolute bottom-1 left-4 w-60 h-60 bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse-gentle" />
      </div> */}

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <p
              className={`text-4xl md:text-6xl font-black mb-4 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                background:
                  "linear-gradient(135deg, #ffffff 0%, #60a5fa 50%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textShadow: "0 0 30px rgba(168, 85, 247, 0.3)",
              }}
            >
              <AnimatedText text="Arpit" />
            </p>


            {/* Hello pill */}
            <div
              className={`relative inline-flex items-center justify-center mb-6 md:h-[39.5px] h-[27px] rounded-full overflow-hidden transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="absolute top-[50%] w-[-2px]  h-4 px-5 inset-2 z-0  backdrop:blur-md blur-sm rotate-ring opacity-40 shadow-md rounded-full"></div>
              <span
                className="relative z-10 inline-block md:px-6 px-5 md:pt-[8px] pt-[3px] md:pb-[10px] pb-[2px] text-sm md:text-md lobster-two-regular-italic lg:font-semibold whitespace-nowrap rounded-full bg-neutral-900/70 text-neutral-100 overflow-hidden"
                style={{
                  backdropFilter: 'blur(20px)',
                  wordSpacing: '1px',
                  letterSpacing: '0.5px',
                }}
              >
                A Full Stack Developer
              </span>
            </div>

            <div className="items-center justify-center px-4">
              <p
                className={`text-sm backdrop-blur-md leading-5 lg:text-xl marcellus transition-all tracking-wide duration-700 ease-in-out transform ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{
                  textShadow: "0 0 20px rgba(255, 255, 255, 0.2)",
                  wordSpacing: "3px",
                }}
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
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >

            <a
              href="#projects"
              className="rounded-3xl px-5 py-2 text-sm lg:text-base adieu-regular font-bold flex items-center gap-2 border border-neutral-700 hover:border-purple-400 transition-all duration-300 box-shadow bg-gradient-to-r from-purple-400/10 to-blue-400/10 hover:from-purple-400 hover:to-blue-400 hover:text-black"
            >
              View My Work 
            </a>

            <a
              href="#contact"
              className="rounded-3xl px-5 py-2 text-sm adieu-regular font-bold lg:text-base flex items-center gap-2 border border-neutral-700 hover:border-purple-400 transition-all duration-300 box-shadow bg-gradient-to-r from-purple-400/10 to-blue-400/10 hover:from-purple-400 hover:to-blue-400 hover:text-black"
            >
              <span className="relative z-10 flex items-center space-x-2">
                {/* <Mail size={18} /> */}
                <span>Lets Connect</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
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
