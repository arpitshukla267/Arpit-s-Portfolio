"use client";
import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Starfield from "./ui/Starfield";

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
      <Starfield />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* ---------------------------------------- */}
          {/* NAME PILL (blur allowed here) */}
          {/* ---------------------------------------- */}
          {/* Hello pill */}
          <div
            className={`relative inline-flex items-center justify-center mb-6 md:h-[39.5px] h-[27px] rounded-full overflow-hidden transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <div className="absolute top-[50%] w-[-2px]  h-4 px-5 inset-2 z-0  backdrop:blur-md blur-sm rotate-ring opacity-40 shadow-md rounded-full"></div>
            <span
              className="relative z-10 inline-block md:px-6 px-5 md:pt-[10px] pt-[4.8px] md:pb-[12px] pb-[4.6px] text-xs md:text-md montserrat-custom lg:font-semibold whitespace-nowrap rounded-full bg-neutral-900/70 text-neutral-100 overflow-hidden"
              style={{
                backdropFilter: "blur(20px)",
                wordSpacing: "1px",
                letterSpacing: "1px",
              }}
            >
              Hello, I'm Arpit
            </span>
          </div>

          {/* ------------------------------------------ */}
          {/* GRADIENT HEADING (kept OUTSIDE blur items) */}
          {/* ------------------------------------------ */}
          <p
            className={`text-3xl md:text-6xl font-black mb-8 leading-tight montserrat-bold transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <span
              className="inline-block bg-clip-text md:py-4 text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #ffffff 0%, #e9e9ff 40%, #dcdcff 100%)",
              }}
            >
              Creating digital experiences
            </span>

            <br />

            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #60a5fa 0%, #a855f7 20%, #9333ea 40%, #c026d3 60%, #db2777 80%, #e879f9 100%)",
              }}
            >
              that make an impact
            </span>
          </p>

          {/* ---------------------------------------- */}
          {/* PARAGRAPH (blur allowed here) */}
          {/* ---------------------------------------- */}
          <p
            className={`text-sm md:text-lg mt-4 transition-all montserrat-custom max-w-2xl mx-auto duration-700 ease-in-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            I'm a Full Stack Developer focused on building fast, scalable, and
            well-crafted digital products. I care about clean architecture,
            smooth interactions, and creating user-friendly experiences that
            actually feel good to use.
          </p>

          {/* ---------------------------------------- */}
          {/* BUTTONS */}
          {/* ---------------------------------------- */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-6 transition-all duration-1000 delay-500 mt-12 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <a
              href="#projects"
              className="rounded-3xl px-5 py-2 text-sm lg:text-base marcellus-regular flex items-center gap-2 border border-neutral-700 hover:border-purple-400 transition-all duration-300 bg-gradient-to-r from-purple-400/10 to-blue-400/10 hover:from-purple-400 hover:to-blue-400 hover:text-black"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-3xl px-5 py-2 text-sm lg:text-base marcellus-regular flex items-center gap-2 border border-neutral-700 hover:border-purple-400 transition-all duration-300 bg-gradient-to-r from-purple-400/10 to-blue-400/10 hover:from-purple-400 hover:to-blue-400 hover:text-black"
            >
              Lets Connect
            </a>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${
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
