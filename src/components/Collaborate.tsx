"use client";
import React from "react";
import { Vortex } from "./ui/vortex";

export default function Collaborate() {
  return (
    <div className="relative text-white overflow-hidden bg-black">
      <Vortex
        particleCount={800}
        baseHue={220} // keeps the natural blue/purple tones
        backgroundColor="transparent"
        className="flex flex-col items-center justify-center md:h-[80vh] h-[70vh]"
      >
        {/* Center Content */}
        <div className="flex flex-col items-center justify-center text-center space-y-4 md:space-y-8 z-10">
          {/* Title */}
          <div className="backdrop-blur-lg bg-white/5 border border-white/20 px-6 py-4 md:px-20 md:py-10 rounded-full shadow-[0_0_25px_rgba(255,255,255,0.15)]">
            <h1
              className="text-3xl md:text-8xl tracking-wide uppercase text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
              style={{
                fontFamily: "var(--font-montserrat-alt)",
                fontWeight: 600,
              }}
            >
              L<span className="text-2xl md:text-7xl">et’s</span> C
              <span className="text-2xl md:text-7xl">ollaborate</span>
            </h1>
          </div>

          {/* Button */}
          <a
            href="mailto:shuklaarpit440@gmail.com"
            className="mt-6 inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-8 py-3 text-white hover:bg-white/20 transition-all backdrop-blur-md text-sm sm:text-base shadow-[0_0_25px_rgba(255,255,255,0.2)]"
          >
            Drop an Email
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              />
            </svg>
          </a>
        </div>
      </Vortex>
    </div>
  );
}
