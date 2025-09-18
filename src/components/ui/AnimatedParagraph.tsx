"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface AnimatedParagraphProps {
  text: string;
}

const AnimatedParagraph = ({ text }: AnimatedParagraphProps) => {
  const words = text.split(" ");

  // ✅ Manage stagger speed based on screen width
  const [staggerSpeed, setStaggerSpeed] = useState(0.025);

  useEffect(() => {
    const updateStagger = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setStaggerSpeed(0.015); // slower on small screens
      } else if (width < 1024) {
        setStaggerSpeed(0.035); // medium on tablets
      } else {
        setStaggerSpeed(0.02); // faster on desktops
      }
    };

    updateStagger();
    window.addEventListener("resize", updateStagger);
    return () => window.removeEventListener("resize", updateStagger);
  }, []);

  return (
    <p
      className="
        relative 
        text-base sm:text-lg md:text-xl lg:text-2xl 
        leading-relaxed sm:leading-relaxed md:leading-loose
        px-2 sm:px-4 md:px-6
        whitespace-pre-wrap break-keep
        poetsen-one-regular w-full
      "
    >
      <motion.span
        className="relative inline"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ staggerChildren: staggerSpeed }}
      >
        {words.map((word, wi) => (
          <span
            key={wi}
            className="inline-flex text-sm lg:text-xl story-script-regular"
          >
            {word.split("").map((char, ci) => (
              <motion.span
                key={ci}
                className="inline-block"
                variants={{
                  hidden: { color: "rgb(156 163 175 / 0.45)" },
                  visible: { color: "rgb(255 255 255 / 1)" },
                }}
                transition={{ duration: 0.3 }}
              >
                {char}
              </motion.span>
            ))}
            {/* add the space after each word */}
            <span>&nbsp;</span>
          </span>
        ))}
      </motion.span>
    </p>
  );
};

export default AnimatedParagraph;
