"use client";
import React from "react";
import { motion } from "framer-motion";

interface AnimatedParagraphProps {
  text: string;
}

const AnimatedParagraph = ({ text }: AnimatedParagraphProps) => {
  const words = text.split(" ");

  return (
    <p
      className="
        relative 
        text-base sm:text-lg md:text-xl lg:text-2xl 
        leading-relaxed sm:leading-relaxed md:leading-loose
        px-2 sm:px-4 md:px-6
        whitespace-pre-wrap break-keep
        poetsen-one-regular
      "
    >
      <motion.span
        className="relative inline"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.6 }}
        transition={{ staggerChildren: 0.05 }}
      >
        {words.map((word, wi) => (
          <span key={wi} className="inline-flex text-sm lg:text-xl story-script-regular">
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
