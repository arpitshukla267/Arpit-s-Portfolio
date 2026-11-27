import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, MapPin } from "lucide-react";
import SkillsSection from "./ui/SkillsSection";
import AnimatedParagraph from "./ui/AnimatedParagraph";
import Journey from "./ui/Journey";

/* Static class maps (Tailwind can't see dynamic `text-${color}-400`) */
const INFO_CARDS = [
  {
    icon: MapPin,
    title: "Location",
    subtitle: "Jhansi, UP, India",
    gradient: "from-blue-500/20",
    iconWrap: "bg-blue-400/10 group-hover:bg-blue-400/20",
    iconColor: "text-blue-400",
    hoverBorder: "hover:border-blue-400/50",
  },
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: "B.Tech CSE (U.G)",
    gradient: "from-purple-500/20",
    iconWrap: "bg-purple-400/10 group-hover:bg-purple-400/20",
    iconColor: "text-purple-400",
    hoverBorder: "hover:border-purple-400/50",
  },
  {
    icon: Briefcase,
    title: "Experience",
    subtitle: "Full Stack Developer At VisitingLink",
    gradient: "from-pink-500/20",
    iconWrap: "bg-pink-400/10 group-hover:bg-pink-400/20",
    iconColor: "text-pink-400",
    hoverBorder: "hover:border-pink-400/50",
  },
];

const About: React.FC = () => {
  return (
    <section id="about" className="relative max-w-[100%] bg-black py-20">
      {/* Floating geometric shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-10 top-1/4 h-4 w-4 rotate-45 bg-blue-400/30 animate-float"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute right-20 top-1/3 h-6 w-6 rounded-full bg-purple-400/30 animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 h-3 w-3 rotate-45 bg-white/30 animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/3 right-1/3 h-5 w-5 rounded-full bg-purple-400/30 animate-float"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-6 pt-6">
        {/* Hero / intro */}
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="montserrat-bold mb-2 text-5xl text-white md:text-6xl"
          >
            About{" "}
            <span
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
          </motion.h2>

          <div className="mx-auto max-w-4xl">
            <div className="my-20">
              <AnimatedParagraph text="I’m passionate about building modern web applications, exploring new technologies and contributing to the developer community. With a strong focus on clean design and performance, I love transforming ideas into scalable and impactful digital experiences." />
            </div>

            <div className="my-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {INFO_CARDS.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 12,
                    delay: index * 0.3,
                  }}
                  className="group relative"
                >
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.gradient} via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                  />
                  <div
                    className={`relative h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] ${card.hoverBorder}`}
                  >
                    <div className="flex flex-col items-center space-y-4 text-center">
                      <div
                        className={`rounded-xl p-4 transition-all duration-300 ${card.iconWrap}`}
                      >
                        <card.icon size={32} className={card.iconColor} />
                      </div>
                      <div>
                        <h4 className="mb-1 text-xl font-bold tracking-wide text-white">
                          {card.title}
                        </h4>
                        <p className="text-sm font-medium text-gray-400">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <SkillsSection />
      </div>

      {/* Journey — curve timeline */}
      <Journey />
    </section>
  );
};

export default About;
