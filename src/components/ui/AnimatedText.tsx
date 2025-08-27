"use client";
import React, { useRef } from "react";
import { useInView } from "framer-motion";

interface AnimatedTextProps {
  text: string;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.3,
  });

  return (
    <div ref={containerRef} className="inline-block leading-relaxed">
      {text.split("").map((char, i) => {
        if (char === " ") {
          return <span key={i}> </span>;
        }
        return (
          <span
            key={i}
            className={`transition-all duration-700 ease-in-out inline-block text-transparent bg-clip-text 
              ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #60a5fa 50%, #a855f7 100%)",
              transitionDelay: `${i * 80}ms`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};

export default AnimatedText;
