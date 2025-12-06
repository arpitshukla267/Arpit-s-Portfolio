"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedParagraphProps {
  text: string;
}

const AnimatedParagraph = ({ text }: AnimatedParagraphProps) => {
  const paraRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = paraRef.current;
    if (!element) return;

    const chars = element.querySelectorAll(".char");

    // GSAP scroll-triggered color reveal
    gsap.to(chars, {
      color: "rgb(255,255,255)", // white
      stagger: 0.05,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top 100%",   // when paragraph enters viewport
        end: "bottom 60%",  // till it almost leaves viewport
        scrub: true,        // smooth scroll-based control
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <p
      ref={paraRef}
      className="
        relative 
        text-base sm:text-lg md:text-xl lg:text-2xl 
        leading-relaxed sm:leading-relaxed md:leading-loose
        px-2 sm:px-4 md:px-6
        whitespace-pre-wrap break-keep
        montserrat-custom w-full
      "
      style={{ color: "rgba(156,163,175,0.45)" }} // start as gray
    >
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="inline-flex text-md lg:text-xl montserrat-custom">
          {word.split("").map((char, ci) => (
            <span key={ci} className="char inline-block">
              {char}
            </span>
          ))}
          <span>&nbsp;</span>
        </span>
      ))}
    </p>
  );
};

export default AnimatedParagraph;
