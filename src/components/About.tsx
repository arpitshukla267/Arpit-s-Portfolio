// import React, { useEffect, useRef, useState } from 'react';
// import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
// import { GraduationCap, Briefcase, MapPin } from 'lucide-react';
// import SkillsSection from './ui/SkillsSection';
// import AnimatedParagraph from './ui/AnimatedParagraph';

// const MilestoneCard: React.FC<{
//   milestone: any;
//   index: number;
//   progress: any; // MotionValue<number>
//   timelineRef: React.RefObject<HTMLDivElement>;
// }> = ({ milestone, index, progress, timelineRef }) => {
//   const ref = useRef<HTMLDivElement>(null);
//   const [triggerPoint, setTriggerPoint] = useState(0);

//   useEffect(() => {
//     if (timelineRef.current && ref.current) {
//       const calculateTrigger = () => {
//         const timelineRect = timelineRef.current!.getBoundingClientRect();
//         const itemRect = ref.current!.getBoundingClientRect();
        
//         // Calculate relative position: how far down the milestone is in the timeline container
//         const relativeTop = itemRect.top - timelineRect.top;
//         // Normalize to 0-1
//         const ratio = relativeTop / timelineRect.height;
//         setTriggerPoint(ratio);
//       };

//       // Initial calculation
//       calculateTrigger();
      
//       // Recalculate on resize
//       window.addEventListener('resize', calculateTrigger);
//       // Small delay to ensure layout is settled
//       const timer = setTimeout(calculateTrigger, 500);
      
//       return () => {
//         window.removeEventListener('resize', calculateTrigger);
//         clearTimeout(timer);
//       };
//     }
//   }, [timelineRef]);

//   // Design decision: Make the trigger slightly earlier than exactly center so it doesn't feel "late"
//   // but strictly bound to the progress.
//   const opacity = useTransform(
//     progress,
//     [triggerPoint - 0.05, triggerPoint], 
//     [0, 1]
//   );
  
//   const scale = useTransform(
//     progress,
//     [triggerPoint - 0.05, triggerPoint],
//     [0.5, 1]
//   );
  
//   const y = useTransform(
//     progress,
//     [triggerPoint - 0.05, triggerPoint],
//     [50, 0]
//   );

//   const isLeft = index % 2 === 0;

//   return (
//     <motion.div 
//       ref={ref}
//       style={{ opacity, scale, y }}
//       className="relative flex items-center"
//     >
//       {/* Left Side (Content for even, spacer for odd) */}
//       <div className={`flex-1 ${isLeft ? 'text-right pr-6 md:pr-12' : 'pl-6 md:pl-12'}`}>
//         {isLeft ? (
//             <div className={`bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl p-5 md:p-8 rounded-2xl border border-gray-700/50 hover:border-${milestone.color}-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_40px_rgba(${milestone.color === 'blue' ? '59,130,246' : milestone.color === 'purple' ? '168,85,247' : '255,255,255'},0.3)]`}>
//             <div className={`inline-block px-3 py-1 bg-${milestone.color}-500/20 rounded-full border border-${milestone.color}-400/30 mb-3`}>
//               <span className={`text-${milestone.color}-400 text-xs font-semibold`}>{milestone.type}</span>
//             </div>
//             <h4 className="md:text-2xl text-lg font-bold text-white mb-3">
//               {milestone.title}
//             </h4>
//             <p className={`text-${milestone.color}-400 font-semibold md:text-lg text-base mb-3`}>
//               {milestone.subtitle}
//             </p>
//             {milestone.org && (
//               <p className="text-gray-300 md:text-base text-sm mb-2 font-medium">
//                 {milestone.org}
//               </p>
//             )}
//             <p className="text-gray-500 md:text-sm text-xs font-medium mb-2">
//               {milestone.date}
//             </p>
//               {milestone.description && (
//                 <p className="text-gray-400 hidden md:block leading-relaxed">
//                   {milestone.description}
//                 </p>
//               )}
//           </div>
//         ) : (
//             <div></div>
//         )}
//       </div>

//       {/* Animated Milestone Dot Center */}
//         <div className="absolute left-1/2 transform -translate-x-1/2 order-2">
//         <motion.div 
//           style={{ scale }}
//           className={`w-6 h-6 bg-${milestone.color}-400 rounded-full border-4 border-black z-10 relative`}
//         >
//           <div className={`absolute inset-0 bg-${milestone.color}-400 rounded-full animate-ping opacity-75`}></div>
//         </motion.div>
//       </div>

//       {/* Right Side (Content for odd, spacer for even) */}
//       <div className={`flex-1 ${!isLeft ? 'pl-6 md:pl-12' : 'pl-8 md:pl-12'}`}>
//         {!isLeft ? (
//             <div className={`bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl p-5 md:p-8 rounded-2xl border border-gray-700/50 hover:border-${milestone.color}-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_40px_rgba(${milestone.color === 'blue' ? '59,130,246' : milestone.color === 'purple' ? '168,85,247' : '255,255,255'},0.3)]`}>
//             <div className={`inline-block px-3 py-1 bg-${milestone.color}-500/20 rounded-full border border-${milestone.color}-400/30 mb-3`}>
//               <span className={`text-${milestone.color}-400 text-xs font-semibold`}>{milestone.type}</span>
//             </div>
//             <h4 className="md:text-2xl text-lg font-bold text-white mb-3">
//               {milestone.title}
//             </h4>
//             <p className={`text-${milestone.color}-400 font-semibold md:text-lg text-base mb-3`}>
//               {milestone.subtitle}
//             </p>
//               {milestone.org && (
//               <p className="text-gray-300 md:text-base text-sm mb-2 font-medium">
//                 {milestone.org}
//               </p>
//             )}
//             <p className="text-gray-500 md:text-sm text-xs font-medium mb-2">
//               {milestone.date}
//             </p>
//               {milestone.description && (
//                 <p className="text-gray-400 hidden md:block leading-relaxed">
//                   {milestone.description}
//                 </p>
//               )}
//           </div>
//         ) : (
//           <div></div>
//         )}
//       </div>
//     </motion.div>
//   );
// };

// const About: React.FC = () => {
//   const [isVisible, setIsVisible] = useState(true);
//   const sectionRef = useRef<HTMLElement>(null);
//   const timelineRef = useRef<HTMLDivElement>(null);

//   // Scroll-based timeline animation using Framer Motion
//   const { scrollYProgress } = useScroll({
//     target: timelineRef,
//     offset: ["start 70%", "end 90%"] 
//   });

//   const scaleY = useSpring(scrollYProgress, {
//     stiffness: 100, // Slightly reduced stiffness for smoother, less jerky movement
//     damping: 30, // Higher damping for less oscillation
//     restDelta: 0.001
//   });

//   // Map 0-1 progress to 0%-100% height string for style
//   const height = useTransform(scaleY, [0, 1], ["0%", "100%"]);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   const milestones = [
//     {
//       id: 0,
//       title: "Bachelor of Technology",
//       subtitle: "Computer Science Engineering",
//       org: "AKTU",
//       date: "2024-2028",
//       icon: "education",
//       type: "EDUCATION",
//       color: "blue",
//       description: ""
//     },
//     {
//       id: 1,
//       title: "Frontend Developer Intern",
//       subtitle: "Yelo India Pvt Ltd",
//       org: "",
//       date: "June 2025 - September 2025",
//       icon: "briefcase",
//       type: "INTERNSHIP",
//       color: "purple",
//       description: "Developed responsive web applications using React, Next.js and modern CSS frameworks."
//     },
//     {
//       id: 2,
//       title: "Full Time Frontend Developer",
//       subtitle: "Vedseem Infotech Pvt Ltd",
//       org: "",
//       date: "2025",
//       icon: "briefcase",
//       type: "FULL-TIME",
//       color: "white",
//       description: "Created custom websites and applications for small businesses and startups."
//     }
//   ];

//   return (
//     <section
//       ref={sectionRef}
//       id="about"
//       className="py-20 bg-black max-w-[100%] relative"
//     >
//       {/* Floating geometric shapes */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div
//           className="absolute top-1/4 left-10 w-4 h-4 bg-blue-400/30 rotate-45 animate-float"
//           style={{ animationDelay: "0s" }}
//         ></div>
//         <div
//           className="absolute top-1/3 right-20 w-6 h-6 bg-purple-400/30 rounded-full animate-float"
//           style={{ animationDelay: "1s" }}
//         ></div>
//         <div
//           className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-white/30 rotate-45 animate-float"
//           style={{ animationDelay: "2s" }}
//         ></div>
//         <div
//           className="absolute bottom-1/3 right-1/3 w-5 h-5 bg-purple-400/30 rounded-full animate-float"
//           style={{ animationDelay: "3s" }}
//         ></div>
//       </div>

//       <div className="container mx-auto px-6 pt-6 relative z-10">
//         {/* Hero Section with Personal Info */}
//         <div className="text-center mb-20">
//          <h2
//             className={`text-5xl md:text-6xl montserrat-bold text-white mb-2 transition-all duration-1000 ${
//               isVisible
//                 ? "opacity-100 translate-y-0"
//                 : "opacity-0 translate-y-10"
//             }`}
//           >
//             About{" "}
//             <span
//               className={`transition-all duration-1000 delay-200 ${
//                 isVisible
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-10"
//               }`}
//               style={{
//                 background:
//                   "linear-gradient(135deg, #60a5fa 0%, #a855f7 50%, #ffffff 100%)",
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//               }}
//             >
//               Me
//             </span>
//           </h2>
   

//           {/* Personal Introduction */}
//           <div
//             className={`max-w-4xl mx-auto transition-all duration-1000 delay-600 ${
//               isVisible
//                 ? "opacity-100 translate-y-0"
//                 : "opacity-0 translate-y-10"
//             }`}
//           >
//             <p className="my-20">
//               <AnimatedParagraph text="I’m passionate about building modern web applications, exploring new technologies and contributing to the developer community. With a strong focus on clean design and performance, I love transforming ideas into scalable and impactful digital experiences." />
//             </p>

//             {/* Personal Details Cards - Redesigned */}
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 my-8 sm:my-12">
//               {/* Location Card */}
//               <div className="group relative overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
//                 <div className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-gray-700/50 hover:border-blue-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
//                   <div className="flex flex-col items-center text-center space-y-4">
//                     <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-400/30 group-hover:border-blue-400/60 transition-all duration-300">
//                       <MapPin className="text-blue-400" size={32} />
//                     </div>
//                     <div>
//                       <h4 className="text-lg sm:text-xl font-bold mb-2 text-white tracking-wide">
//                         Location
//                       </h4>
//                       <p className="text-sm sm:text-base text-gray-300 font-medium">
//                         Jhansi, UP, India
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Education Card */}
//               <div className="group relative overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
//                 <div className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-gray-700/50 hover:border-purple-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
//                   <div className="flex flex-col items-center text-center space-y-4">
//                     <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-400/30 group-hover:border-purple-400/60 transition-all duration-300">
//                       <GraduationCap className="text-purple-400" size={32} />
//                     </div>
//                     <div>
//                       <h4 className="text-lg sm:text-xl font-bold mb-2 text-white tracking-wide">
//                         Education
//                       </h4>
//                       <p className="text-sm sm:text-base text-gray-300 font-medium">
//                         B.Tech CSE (U.G)
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Experience Card */}
//               <div className="group relative overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
//                 <div className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-gray-700/50 hover:border-white/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
//                   <div className="flex flex-col items-center text-center space-y-4">
//                     <div className="p-4 bg-white/10 rounded-xl border border-white/30 group-hover:border-white/60 transition-all duration-300">
//                       <Briefcase className="text-white" size={32} />
//                     </div>
//                     <div>
//                       <h4 className="text-lg sm:text-xl font-bold mb-2 text-white tracking-wide">
//                         Experience
//                       </h4>
//                       <p className="text-sm sm:text-base text-gray-300 font-medium">
//                         Intern At Yelo India
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Skills Section with Enhanced Design */}
//         <SkillsSection />

//         {/* Journey Timeline - Scroll-based Animation */}
//         <div
//           className={`transition-all duration-1000 delay-1200 ${
//             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
//           }`}
//         >
//           <div className="text-center mb-16">
//             <h3 className="md:text-6xl text-4xl text-white mt-44 montserrat-bold lg:mt-4 mb-4">
//               My Journey
//             </h3>
//             <p className="text-gray-400 max-w-2xl manrope-medium mx-auto text-lg">
//               Key milestones in my development career
//             </p>
//           </div>

//           <div className="max-w-4xl mx-auto" ref={timelineRef}>
//             <div className="relative pb-20">
//               {/* Background Timeline line */}
//               <div className="absolute left-1/2 transform -translate-x-1/2 w-1 md:h-full h-full bg-gray-800 rounded-full"></div>
              
//               {/* Animated Progress Timeline line */}
//               <motion.div 
//                 className="absolute left-1/2 transform -translate-x-1/2 w-1 rounded-full transition-all duration-100 ease-linear"
//                 style={{
//                   height,
//                   backgroundImage: "linear-gradient(90deg, #60a5fa 0%, #a855f7 20%, #9333ea 40%, #c026d3 60%, #db2777 80%, #e879f9 100%)",
//                 }}
//               ></motion.div>

//               <div className="space-y-24 md:space-y-32 flex flex-col justify-between">
//                 {milestones.map((milestone, index) => (
//                   <MilestoneCard 
//                     key={milestone.id} 
//                     milestone={milestone} 
//                     index={index} 
//                     progress={scaleY}
//                     timelineRef={timelineRef}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;

import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Briefcase, MapPin } from 'lucide-react';
import SkillsSection from './ui/SkillsSection';
import AnimatedParagraph from './ui/AnimatedParagraph';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [visibleMilestones, setVisibleMilestones] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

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

  // Scroll-based timeline animation - Optimized with RAF for smooth performance
  useEffect(() => {
    let rafId: number | null = null;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(() => {
          if (!timelineRef.current) {
            ticking = false;
            return;
          }

          const timelineElement = timelineRef.current;
          const rect = timelineElement.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          // Calculate timeline progress more smoothly
          const timelineTop = rect.top;
          const timelineHeight = rect.height;
          const timelineBottom = timelineTop + timelineHeight;
          
          // Improved progress calculation for smoother fill
          if (timelineBottom > 0 && timelineTop < windowHeight) {
            // Calculate how far we've scrolled through the timeline
            const visibleStart = Math.max(0, windowHeight - timelineTop);
            const scrollableDistance = windowHeight + timelineHeight;
            const scrollProgress = Math.min(Math.max(visibleStart / scrollableDistance, 0), 1);
            
            setTimelineProgress(scrollProgress * 110);

            // Get all milestone dots and check if the timeline line has reached them
            const milestoneElements = timelineElement.querySelectorAll('[data-milestone]');
            const newVisibleMilestones: number[] = [];
            
            milestoneElements.forEach((element, index) => {
              const milestoneRect = element.getBoundingClientRect();
              const milestoneTop = milestoneRect.top;
              
              // Calculate the position of the timeline line's bottom edge
              const timelineLineBottom = timelineTop + (timelineHeight * scrollProgress);
              
              // Show milestone when the timeline line reaches or passes the milestone
              if (timelineLineBottom >= milestoneTop) {
                newVisibleMilestones.push(index);
              }
            });
            
            setVisibleMilestones(newVisibleMilestones);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);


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
                className="absolute left-1/2 transform -translate-x-1/2 w-1 rounded-full transition-all duration-100 ease-linear"
                style={{
                height: `${timelineProgress}%`,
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
                      <h4 className="md:text-2xl text-lg font-bold text-white mb-3">
                        Bachelor of Technology
                      </h4>
                      <p className="text-blue-400 font-semibold md:text-lg text-base mb-3">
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
                    <div className={`w-6 h-6 bg-blue-400 rounded-full border-4 border-black transition-all duration-500 ${
                      visibleMilestones.includes(0) ? 'scale-100 animate-pulse' : 'scale-0'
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
                    <div className={`w-6 h-6 bg-purple-400 rounded-full border-4 border-black transition-all duration-500 ${
                      visibleMilestones.includes(1) ? 'scale-100 animate-pulse' : 'scale-0'
                    }`}>
                      <div className="absolute inset-0 bg-purple-400 rounded-full animate-ping opacity-75"></div>
                    </div>
                  </div>

                  <div className="flex-1 pl-6 md:pl-12">
                    <div className="bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl p-5 md:p-8 rounded-2xl border border-gray-700/50 hover:border-purple-400/70 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]">
                      <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full border border-purple-400/30 mb-3">
                        <span className="text-purple-400 text-xs font-semibold">INTERNSHIP</span>
                      </div>
                      <h4 className="md:text-2xl text-lg font-bold text-white mb-3">
                        Frontend Developer Intern
                      </h4>
                      <p className="text-purple-400 font-semibold md:text-lg text-base mb-3">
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
                      <h4 className="md:text-2xl text-lg font-bold text-white mb-3">
                        Full Time Frontend Developer
                      </h4>
                      <p className="text-white font-semibold md:text-lg text-base mb-3">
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
                    <div className={`w-6 h-6 bg-white rounded-full border-4 border-black transition-all duration-500 ${
                      visibleMilestones.includes(2) ? 'scale-100 animate-pulse' : 'scale-0'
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