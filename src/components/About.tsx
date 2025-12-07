

import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Briefcase, MapPin } from 'lucide-react';
import SkillsSection from './ui/SkillsSection';
import AnimatedParagraph from './ui/AnimatedParagraph';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [visibleMilestones, setVisibleMilestones] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  // Ref for milestone dots to calculate their positions
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current || !progressRef.current) return;

      const timelineRect = timelineRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Define the "trigger point" on the screen (e.g., center or slightly below)
      // This is the point where the "pen" is drawing the line
      const triggerPoint = viewportHeight * 0.55; 

      // Calculate the distance from the top of the timeline to the trigger point
      // If timeline is below trigger, progress is 0.
      // As it moves up, distance increases.
      const dist = triggerPoint - timelineRect.top;

      // Clamp the height between 0 and the full timeline height
      const height = Math.max(0, Math.min(dist, timelineRect.height));

      // 1. Update the Progress Line Height
      progressRef.current.style.height = `${height}px`;

      // 2. Check Milestones Sync
      const newVisibleMilestones = [...visibleMilestones];
      let hasChanges = false;

      milestoneRefs.current.forEach((dot, index) => {
        if (!dot) return;

        // The dot is relative to the timeline container, so we can use offsetTop
        // Adjust offset logic if the dot is nested differently, but typically offsetTop works 
        // if the nearest positioned ancestor is the timeline container.
        // Here, the 'dot' wrapper is absolute positioned inside the relative milestone container,
        // which flows in the relative timeline container.
        // Let's rely on getBoundingClientRect for absolute precision relative to viewport
        
        const dotRect = dot.getBoundingClientRect();
        // The line "reaches" the dot when the dot's center/top passes the trigger point
        // Or strictly: did the line's height cover the dot's relative position?
        // Since we defined height = triggerPoint - timelineRect.top
        // And dot is at some dist from timelineRect.top
        // It matches exactly when line bottom >= dot position
        
        if (dotRect.top <= triggerPoint) {
           if (!newVisibleMilestones.includes(index)) {
             newVisibleMilestones.push(index);
             hasChanges = true;
           }
        } else {
           // Optional: Remove if scrolling back up? 
           // Usually better to keep them visible once triggered for better UX, 
           // but removing them makes it feel responsive to scroll direction.
           if (newVisibleMilestones.includes(index)) {
             newVisibleMilestones.splice(newVisibleMilestones.indexOf(index), 1);
             hasChanges = true;
           }
        }
      });

      if (hasChanges) {
        setVisibleMilestones(newVisibleMilestones);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [visibleMilestones]);


  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 bg-black max-w-[100%] relative"
    >
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-10 w-4 h-4 bg-blue-400/30 rotate-45 animate-float"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="absolute top-1/3 right-20 w-6 h-6 bg-purple-400/30 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-white/30 rotate-45 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-1/3 right-1/3 w-5 h-5 bg-purple-400/30 rounded-full animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 pt-6 relative z-10">
        {/* Hero Section with Personal Info */}
        <div className="text-center mb-20">
         <h2
            className={`text-5xl md:text-6xl montserrat-bold text-white mb-2 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            About{" "}
            <span
              className={`transition-all duration-1000 delay-200 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                background:
                  "linear-gradient(135deg, #60a5fa 0%, #a855f7 50%, #ffffff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Me
            </span>
          </h2>
   

          {/* Personal Introduction */}
          <div
            className={`max-w-4xl mx-auto transition-all duration-1000 delay-600 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <p className="my-20">
              <AnimatedParagraph text="I’m passionate about building modern web applications, exploring new technologies and contributing to the developer community. With a strong focus on clean design and performance, I love transforming ideas into scalable and impactful digital experiences." />
            </p>

            {/* Personal Details Cards - Redesigned */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 my-8 sm:my-12">
              {/* Location Card */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-gray-700/50 hover:border-blue-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-400/30 group-hover:border-blue-400/60 transition-all duration-300">
                      <MapPin className="text-blue-400" size={32} />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold mb-2 text-white tracking-wide">
                        Location
                      </h4>
                      <p className="text-sm sm:text-base text-gray-300 font-medium">
                        Jhansi, UP, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education Card */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-gray-700/50 hover:border-purple-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-400/30 group-hover:border-purple-400/60 transition-all duration-300">
                      <GraduationCap className="text-purple-400" size={32} />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold mb-2 text-white tracking-wide">
                        Education
                      </h4>
                      <p className="text-sm sm:text-base text-gray-300 font-medium">
                        B.Tech CSE (U.G)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Card */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-gray-700/50 hover:border-white/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-white/10 rounded-xl border border-white/30 group-hover:border-white/60 transition-all duration-300">
                      <Briefcase className="text-white" size={32} />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold mb-2 text-white tracking-wide">
                        Experience
                      </h4>
                      <p className="text-sm sm:text-base text-gray-300 font-medium">
                        Intern At Yelo India
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section with Enhanced Design */}
        <SkillsSection />

        {/* Journey Timeline - Scroll-based Animation */}
        <div
          className={`transition-all duration-1000 delay-1200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h3 className="md:text-6xl text-4xl text-white mt-44 montserrat-bold lg:mt-4 mb-4">
              My Journey
            </h3>
            <p className="text-gray-400 max-w-2xl manrope-medium mx-auto text-lg">
              Key milestones in my development career
            </p>
          </div>

          <div className="max-w-4xl mx-auto" ref={timelineRef}>
            <div className="relative pb-20">
              {/* Background Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 md:h-full h-full bg-gray-800 rounded-full"></div>
              
              {/* Animated Progress Timeline line */}
              <div 
                ref={progressRef}
                className="absolute left-1/2 transform -translate-x-1/2 w-1 rounded-full transition-all duration-100 ease-linear"
                style={{
                height: "0%",
                backgroundImage:
                  "linear-gradient(90deg, #60a5fa 0%, #a855f7 20%, #9333ea 40%, #c026d3 60%, #db2777 80%, #e879f9 100%)",
              }}
              ></div>

              <div className="space-y-24 md:space-y-32 flex flex-col justify-between">
                {/* Education Milestone */}
                <div 
                  data-milestone="0"
                  className={`relative flex items-center transition-all duration-700 ease-out ${
                    visibleMilestones.includes(0) 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-20'
                  }`}
                >
                  <div className="flex-1 text-right pr-6 md:pr-12">
                    <div className="bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl p-5 md:p-8 rounded-2xl border border-gray-700/50 hover:border-blue-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]">
                      <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full border border-blue-400/30 mb-3">
                        <span className="text-blue-400 text-xs font-semibold">EDUCATION</span>
                      </div>
                      <h4 className="md:text-2xl text-md font-semibold md:font-bold text-white mb-3">
                        Bachelor of Technology
                      </h4>
                      <p className="text-blue-400 font-semibold md:text-lg text-sm mb-3">
                        Computer Science Engineering
                      </p>
                      <p className="text-gray-300 md:text-base text-sm mb-2 font-medium">
                        AKTU
                      </p>
                      <p className="text-gray-500 md:text-sm text-xs font-medium">
                        2024-2028
                      </p>
                    </div>
                  </div>

                  {/* Animated Milestone Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2">
                    <div 
                      ref={(el) => (milestoneRefs.current[0] = el)}
                      className={`w-6 h-6 bg-blue-400 rounded-full border-4 border-black transition-all duration-500 ${
                      visibleMilestones.includes(0) ? 'scale-100 animate-pulse' : 'scale-75 opacity-50'
                    }`}>
                      <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                    </div>
                  </div>

                  <div className="flex-1 pl-8 md:pl-12"></div>
                </div>

                {/* Experience 1 Milestone */}
                <div 
                  data-milestone="1"
                  className={`relative flex items-center transition-all duration-700 ease-out ${
                    visibleMilestones.includes(1) 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-20'
                  }`}
                >
                  <div className="flex-1 pr-6 md:pr-12"></div>

                  {/* Animated Milestone Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2">
                    <div 
                      ref={(el) => (milestoneRefs.current[1] = el)}
                      className={`w-6 h-6 bg-purple-400 rounded-full border-4 border-black transition-all duration-500 ${
                      visibleMilestones.includes(1) ? 'scale-100 animate-pulse' : 'scale-75 opacity-50'
                    }`}>
                      <div className="absolute inset-0 bg-purple-400 rounded-full animate-ping opacity-75"></div>
                    </div>
                  </div>

                  <div className="flex-1 pl-6 md:pl-12">
                    <div className="bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl p-5 md:p-8 rounded-2xl border border-gray-700/50 hover:border-purple-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]">
                      <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full border border-purple-400/30 mb-3">
                        <span className="text-purple-400 text-xs font-semibold">INTERNSHIP</span>
                      </div>
                      <h4 className="md:text-2xl text-md font-semibold md:font-bold text-white mb-3">
                        Frontend Developer Intern
                      </h4>
                      <p className="text-purple-400 font-semibold md:text-lg text-sm mb-3">
                        Yelo India Pvt Ltd
                      </p>
                      <p className="text-gray-300 mb-3 md:text-sm text-xs font-medium">
                        June 2025 - September 2025
                      </p>
                      <p className="text-gray-400 hidden md:block leading-relaxed">
                        Developed responsive web applications using React, Next.js and modern CSS frameworks.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Experience 2 Milestone */}
                <div 
                  data-milestone="2"
                  className={`relative flex items-center transition-all duration-700 ease-out ${
                    visibleMilestones.includes(2) 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-20'
                  }`}
                >
                  <div className="flex-1 text-right pr-6 md:pr-12">
                    <div className="bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl p-5 md:p-8 rounded-2xl border border-gray-700/50 hover:border-white/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                      <div className="inline-block px-3 py-1 bg-white/10 rounded-full border border-white/30 mb-3">
                        <span className="text-white text-xs font-semibold">FULL-TIME</span>
                      </div>
                      <h4 className="md:text-2xl text-md font-semibold md:font-bold text-white mb-3">
                        Full Time Frontend Developer
                      </h4>
                      <p className="text-white font-semibold md:text-lg text-sm mb-3">
                        Vedseem Infotech Pvt Ltd
                      </p>
                      <p className="text-gray-300 mb-3 md:text-sm text-xs font-medium">
                        2025
                      </p>
                      <p className="text-gray-400 hidden md:block leading-relaxed">
                        Created custom websites and applications for small businesses and startups.
                      </p>
                    </div>
                  </div>

                  {/* Animated Milestone Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2">
                    <div 
                      ref={(el) => (milestoneRefs.current[2] = el)}
                      className={`w-6 h-6 bg-white rounded-full border-4 border-black transition-all duration-500 ${
                      visibleMilestones.includes(2) ? 'scale-100 animate-pulse' : 'scale-75 opacity-50'
                    }`}>
                      <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-75"></div>
                    </div>
                  </div>

                  <div className="flex-1 pl-8 md:pl-12"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;