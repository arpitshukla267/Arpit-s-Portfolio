import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Briefcase, MapPin } from 'lucide-react';
import SkillsSection from './ui/SkillsSection';
import AnimatedParagraph from './ui/AnimatedParagraph';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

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

            {/* Personal Details Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 my-6 sm:my-12">
              <div className="bg-black/50 backdrop-blur-sm p-4 sm:p-6 rounded-lg sm:rounded-xl border border-gray-600/50 hover:border-blue-400/50 transition-all duration-500 hover:transform hover:scale-105 text-center">
                <MapPin
                  className="text-blue-400 mb-1 sm:mb-3 mx-auto"
                  size={20}
                />
                <h4 className="text-xs sm:text-lg font-semibold mb-1 sm:mb-2 text-white">
                  Location
                </h4>
                <p className="text-[10px] sm:text-gray-400 sm:text-base">
                  Jhansi, Up, India
                </p>
              </div>

              <div className="bg-black/50 backdrop-blur-sm p-4 sm:p-6 rounded-lg sm:rounded-xl border border-gray-600/50 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:scale-105 text-center">
                <GraduationCap
                  className="text-purple-400 mb-1 sm:mb-3 mx-auto"
                  size={20}
                />
                <h4 className="text-xs sm:text-lg font-semibold mb-1 sm:mb-2 text-white">
                  Education
                </h4>
                <p className="text-[10px] sm:text-gray-400 sm:text-base">
                  B.Tech CSE(U.G)
                </p>
              </div>

              <div className="bg-black/50 backdrop-blur-sm p-4 sm:p-6 rounded-lg sm:rounded-xl border border-gray-600/50 hover:border-white/50 transition-all duration-500 hover:transform hover:scale-105 text-center">
                <Briefcase
                  className="text-white mb-1 sm:mb-3 mx-auto"
                  size={20}
                />
                <h4 className="text-xs sm:text-lg font-semibold mb-1 sm:mb-2 text-white">
                  Experience
                </h4>
                <p className="text-[10px] sm:text-gray-400 sm:text-base">
                  Intern At Yelo India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section with Enhanced Design */}
        <SkillsSection />

        {/* Journey Timeline */}
        <div
          className={`transition-all duration-1000 delay-1200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-12">
            <h3 className="md:text-6xl text-4xl text-white mt-44 montserrat-bold lg:mt-4 mb-4">
              My Journey
            </h3>
            <p className="text-gray-400 max-w-2xl manrope-medium mx-auto">
              Key milestones in my development career
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 timeline rounded-full"></div>

              <div className="space-y-12 flex flex-col justify-between">
                {/* Education */}
                <div className="relative flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <div className="bg-black/50 backdrop-blur-sm md:p-6 p-3 rounded-xl border border-gray-600/50 hover:border-blue-400/50 transition-all duration-500 hover:transform hover:scale-105">
                      <h4 className="md:text-xl text-md font-bold text-white mb-2">
                        Bachelor of Technology
                      </h4>
                      <p className="text-blue-400 font-medium md:text-md text-sm mb-2">
                        Computer Science Engineering
                      </p>
                      <p className="text-gray-400 md:text-md text-sm mb-1">
                        AKTU
                      </p>
                      <p className="text-gray-500 md:text-sm text-xs">
                        2024-2028
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-400 rounded-full border-4 border-black"></div>

                  <div className="flex-1 pl-8"></div>
                </div>

                {/* Experience 1 */}
                <div className="relative flex items-center">
                  <div className="flex-1 pr-8"></div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full border-4 border-black"></div>

                  <div className="flex-1 pl-8">
                    <div className="bg-black/50 backdrop-blur-sm md:p-6 p-3 rounded-xl border border-gray-600/50 hover:border-purple-400/50 transition-all duration-500 hover:transform hover:scale-105">
                      <h4 className="md:text-xl text-md font-bold text-white mb-2">
                        Frontend Developer Intern
                      </h4>
                      <p className="text-purple-400 font-medium md:text-md text-sm mb-2">
                        Yelo India Pvt Ltd
                      </p>
                      <p className="text-gray-400 mb-2 md:text-sm text-xs">
                        June 2025 - September 2025
                      </p>
                      <p className="text-gray-300 hidden md:block">
                        Developed responsive web applications using React, Next
                        JS and modern CSS frameworks.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Experience 2 */}
                <div className="relative flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <div className="bg-black/50 backdrop-blur-sm md:p-6 p-3 rounded-xl border border-gray-600/50 hover:border-white/50 transition-all duration-500 hover:transform hover:scale-105">
                      <h4 className="md:text-xl text-md font-bold text-white mb-2">
                        Full Time Frontend Developer
                      </h4>
                      <p className="text-white font-medium md:text-md text-sm mb-2">
                        Vedseem Infotech Pvt Ltd
                      </p>
                      <p className="text-gray-400 mb-2 md:text-sm text-xs">
                        2025
                      </p>
                      <p className="text-gray-300 hidden md:block">
                        Created custom websites and applications for small
                        businesses and startups.
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rounded-full border-4 border-black"></div>

                  <div className="flex-1 pl-8"></div>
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