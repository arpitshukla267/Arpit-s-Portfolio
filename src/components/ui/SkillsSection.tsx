'use client';
import React, { useRef, useEffect, useState } from 'react';

const skills = [
  {
    id: 1,
    title: 'Frontend',
    desc: "Building interfaces that don’t just look good – they feel good",
    tags: ['HTML5', 'CSS3/Sass', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'Backend',
    desc: 'Handles the application’s business logic, database interactions, authentication, secure storage, and smooth integration with backend APIs.',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 3,
    title: 'Software Development',
    desc: 'Proficient in both procedural and object-oriented programming using C and C++. Developed efficient and maintainable code for various projects.',
    tags: ['C', 'C++'],
  }
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => setIsVisible(entry.isIntersecting),
  //     { threshold: 0.1 }
  //   );
  //   if (sectionRef.current) observer.observe(sectionRef.current);
  //   return () => {
  //     if (sectionRef.current) observer.unobserve(sectionRef.current);
  //   };
  // }, []);

  return (
    <section className=" min-h-[135vh] mt-[10rem] md:mt-[20rem] lg:min-h-[155vh] bg-transparent overflow-visible">
      {/* Sticky Heading */}
      <div className="sticky top-1/2 lg:-translate-y-1/2 flex justify-center items-center z-10 text-center pointer-events-none">
        <h2
          className={`text-[12vw] leading-none font-extrabold transition-all duration-1000 ${
            isVisible ? 'opacity-50 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="bg-gradient-to-r font-black from-blue-400 via-purple-400 to-white bg-clip-text text-transparent">
            THINGS I AM GOOD AT
          </span>
        </h2>
      </div>
    
      {/* Skills Cards */}
      <div
        ref={sectionRef}
        className={`mt-10 w-full z-10 flex flex-col gap-10 min-h-fit items-center justify-between transition-opacity duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-8">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="bg-white/10 backdrop-blur-md min-h-[18rem] flex flex-col justify-start gap-3 p-6 rounded-2xl border border-white/10 w-76 lg:w-96 text-white relative z-20 hover:scale-105 duration-500 transition-transform"
            >
              <h2 className="text-2xl font-semibold mb-2">{`0${skill.id} ${skill.title}`}</h2>
              <p className="text-gray-300 text-md mb-4">{skill.desc}</p>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm bg-white/20 rounded-full text-white backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
