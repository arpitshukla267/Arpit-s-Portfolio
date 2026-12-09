import React from "react";
import { motion, type Variants } from "framer-motion";
import { GraduationCap, Briefcase, MapPin, ArrowUpRight } from "lucide-react";
import SkillsSection from "./ui/SkillsSection";
import AnimatedParagraph from "./ui/AnimatedParagraph";
import Journey from "./ui/Journey";

/* Static class maps (Tailwind can't see dynamic `text-${color}-400`) */
const INFO_CARDS = [
  {
    icon: MapPin,
    title: "Location",
    subtitle: "Jhansi, UP, India",
    iconColor: "text-blue-400",
    circleBorder: "border-blue-400/40",
    circleGlow: "shadow-[0_0_30px_-4px_rgba(96,165,250,0.45)]",
    accent: "from-blue-400",
  },
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: "B.Tech CSE (U.G)",
    iconColor: "text-purple-400",
    circleBorder: "border-purple-400/40",
    circleGlow: "shadow-[0_0_30px_-4px_rgba(192,132,252,0.45)]",
    accent: "from-purple-400",
  },
  {
    icon: Briefcase,
    title: "Experience",
    subtitle: "Full Stack Developer At VisitingLink",
    iconColor: "text-pink-400",
    circleBorder: "border-pink-400/40",
    circleGlow: "shadow-[0_0_30px_-4px_rgba(244,114,182,0.45)]",
    accent: "from-pink-400",
  },
];

const HEADING_LINES = ["About", "Me"];

const INTRO_TEXT =
  "I’m passionate about building modern web applications, exploring new technologies and contributing to the developer community. With a strong focus on clean design and performance, I love transforming ideas into scalable and impactful digital experiences.";

const lineVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.33, 1, 0.68, 1] },
  },
};

const headingContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const circleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut", delay: 0.1 },
  },
};

const gradientText: React.CSSProperties = {
  background: "linear-gradient(135deg, #60a5fa 0%, #a855f7 50%, #ffffff 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative max-w-[100%] overflow-x-clip bg-black pt-20 pb-20 lg:overflow-visible"
    >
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

      {/* ================= SPLIT LAYOUT (Core Strengths style) ================= */}
      <div className="relative z-10 mx-auto grid max-w-[100%] grid-cols-1 lg:grid-cols-[70%_30%]">
        {/* ---------- LEFT PANEL ---------- */}
        <div className="relative flex flex-col items-start justify-center gap-8 border-y border-white/10 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent px-8 py-10 backdrop-blur-xl sm:px-14 sm:py-12 lg:gap-10 lg:border-y-0 lg:border-r lg:px-14 lg:py-10">
          {/* 1. Heading — one line */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={headingContainerVariants}
            className="montserrat-bold whitespace-nowrap text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[54px] lg:text-[58px]"
          >
            {HEADING_LINES.map((line, i) => (
              <span
                key={line}
                className="inline-block overflow-hidden pb-1 pr-[0.25em] align-top last:pr-0"
              >
                <motion.span variants={lineVariants} className="block">
                  {i === HEADING_LINES.length - 1 ? (
                    <span style={gradientText}>{line}</span>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          {/* 2. Scroll-based text animation (same as the old About Me intro).
              No negative margins: AnimatedParagraph's own root padding/margin
              is zeroed (direct child only, so word spacing inside is safe).
              The text now starts on the same left edge as the heading and
              the button at every screen width. */}
          <div className="max-w-2xl text-left lg:max-w-[90%] [&>*]:!ml-0 [&>*]:!mr-0 [&>*]:!px-0">
            <AnimatedParagraph text={INTRO_TEXT} />
          </div>

          {/* 3. Button */}
          <motion.a
            href="/contact"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={fadeUpVariants}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors hover:border-purple-400/50 hover:bg-white/10"
          >
            Get In Touch
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2.4}
            />
          </motion.a>
        </div>

        {/* ---------- RIGHT LIST PANEL ---------- */}
        <div className="flex flex-col justify-center gap-8 bg-black px-4 py-12 sm:px-14 sm:py-20 lg:gap-14 lg:px-0 lg:py-16">
          {INFO_CARDS.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={itemVariants}
                transition={{ delay: index * 0.08 }}
                className="group relative flex items-start gap-6 sm:gap-8 lg:gap-0 lg:pl-[76px] lg:pr-8"
              >
                {/* Circle — at lg+ it is absolutely positioned on the seam
                    (left edge of this panel, centered with -translate-x-1/2)
                    so it sits half on the left panel, half on the right.
                    The positioning lives on this plain wrapper; the inner
                    motion.div only animates scale, so framer-motion's
                    transform never overrides the translate. */}
                <div className="shrink-0 lg:absolute lg:left-0 lg:top-0 lg:z-10 lg:-translate-x-1/2">
                  <motion.div
                    variants={circleVariants}
                    className={`flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 bg-[#0b0b12] transition-transform duration-500 group-hover:scale-110 sm:h-[80px] sm:w-[80px] ${card.circleBorder} ${card.circleGlow}`}
                  >
                    <Icon
                      className={`h-7 w-7 sm:h-8 sm:w-8 ${card.iconColor}`}
                      strokeWidth={2.2}
                    />
                  </motion.div>
                </div>

                {/* Text — sits right next to the circle */}
                <div className="min-w-0 flex-1 pt-1 text-left">
                  <h3 className="montserrat-bold mb-2 text-[19px] font-bold leading-[1.3] text-white sm:text-[21px]">
                    {card.title}
                  </h3>
                  <div
                    className={`mb-3 h-[2px] w-10 rounded-full bg-gradient-to-r ${card.accent} to-transparent transition-all duration-500 group-hover:w-20`}
                  />
                  <p className="w-full text-[14.5px] font-medium leading-[1.65] text-gray-400">
                    {card.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Skills — untouched */}
      <div className="container relative z-10 mx-auto px-6 pt-20">
        <SkillsSection />
      </div>

      {/* Journey — curve timeline, untouched */}
      <Journey />
    </section>
  );
};

export default About;
