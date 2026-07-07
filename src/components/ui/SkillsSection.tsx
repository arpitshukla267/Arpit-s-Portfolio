'use client';
import React, { useRef, useState } from 'react';

const skills = [
  {
    id: 1,
    title: "Frontend",
    desc: "Building interfaces that don’t just look good – they feel good",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next Js",
      "Tailwind CSS",
      "Typescript",
      "REST API Integration",
      "Context API",
    ],
  },
  {
    id: 2,
    title: "Backend",
    desc: "Logic, APIs and databases – the engine behind the experience.",
    tags: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "WebSockets",
      "PostgreSQL",
      "Pgvector",
      "RAG",
    ],
  },
  {
    id: 3,
    title: "Devops, Tools & Deployment",
    desc: "Building robust, end-to-end pipelines that ensure seamless delivery, scalability, and production-ready applications.",
    tags: [
      "Docker",
      "Github",
      "Vercel",
      "Postman",
      "Render",
      "Hostinger",
      "Cloud Deployment",
      "DNS & Domain Configuration",
    ],
  },
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  return (
    <section className="relative min-h-[135vh] mt-[10rem] md:mt-[20rem] lg:min-h-[155vh] overflow-visible">
      {/* Sticky Heading */}
      <div className="sticky top-1/2 lg:-translate-y-1/2 flex justify-center items-center z-10 text-center pointer-events-none">
        <h2
          className={`text-[12vw] lg:text-[10vw] leading-none font-extrabold transition-all duration-1000 ${
            isVisible ? 'opacity-80 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className=" text-white playfair-display ">THINGS I AM GOOD AT</span>
        </h2>
      </div>

      {/* 🔥 Glowing Conic Gradient Behind Cards */}
      <div className="absolute inset-0 -top-20 flex justify-center items-center -z-10">
        <div
          className="w-[60%] h-[60%] rounded-full blur-3xl opacity-40"
          style={{
            background: `conic-gradient(
              from 0deg at 50% 50%,
              rgba(59,130,246,0.25) 0deg,   /* blue */
              rgba(147,51,234,0.25) 120deg, /* purple */
              rgba(236,72,153,0.25) 240deg, /* pink */
              rgba(59,130,246,0.25) 360deg  /* back to blue */
            )`,
          }}
        ></div>
      </div>

      {/* Cards */}
      <div
        ref={sectionRef}
        className={`relative mt-10 flex flex-col lg:flex-row gap-10 items-start justify-center transition-opacity duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'
        }`}
      >
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="bg-black/40 backdrop-blur-xl h-[22rem] flex flex-col p-6 rounded-3xl border border-white/10 w-80 lg:w-96 text-white relative z-20 hover:scale-105 duration-500 transition-transform shadow-xl"
          >
            {/* Fixed height for number + title section to accommodate 2-line titles */}
            <div className="h-[5.5rem] mb-4">
              <h2 className="text-xl font-semibold poppins-bold mb-1">{`0${skill.id}`}</h2>
              <h3 className="text-2xl font-bold poppins-bold leading-tight">{skill.title}</h3>
            </div>
            
            {/* Description - fixed height to ensure tags align */}
            <div className='h-[6.5rem] mb-4 '>          
              <p className="text-gray-200 text-md">{skill.desc}</p>
            </div>
            
            {/* Tags - aligned at bottom with fixed position */}
            <div className="flex flex-wrap gap-2">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-2 text-sm border border-white/20 rounded-xl bg-white/5 text-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
