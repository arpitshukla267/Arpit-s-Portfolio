import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase } from "lucide-react";

/* ---- Apni dates yahan badal sakte ho ---- */
const DEGREE_START = new Date("2024-08-01");
const DEGREE_END = new Date("2028-06-30");
const JOB_START = new Date("2026-08-01");

const monthsBetween = (from: Date, to: Date) =>
  Math.max(
    0,
    (to.getFullYear() - from.getFullYear()) * 12 +
      to.getMonth() -
      from.getMonth(),
  );

const timeFmt = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

const InfoStrip: React.FC = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(() => new Date());

  // Live clock + counters, har 30 sec mein refresh
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  // Cursor spotlight (CSS vars set hote hain, re-render nahi hota)
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = panelRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const degreeMonths = monthsBetween(DEGREE_START, now);
  const degreeYear = Math.min(4, Math.floor(degreeMonths / 12) + 1);
  const degreePct = Math.min(
    100,
    Math.max(
      0,
      ((now.getTime() - DEGREE_START.getTime()) /
        (DEGREE_END.getTime() - DEGREE_START.getTime())) *
        100,
    ),
  );

  const jobMonths = monthsBetween(JOB_START, now);
  const jobText =
    jobMonths === 0
      ? "Just started"
      : `${jobMonths} month${jobMonths > 1 ? "s" : ""} in`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7 }}
      ref={panelRef}
      onMouseMove={handleMove}
      className="group relative my-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] text-left backdrop-blur-xl"
    >
      {/* Cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(168,85,247,0.16), rgba(96,165,250,0.06) 40%, transparent 70%)",
        }}
      />

      <div className="relative grid grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {/* Location */}
        <div className="flex flex-col gap-5 p-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-400/10 ring-1 ring-blue-400/30">
            <MapPin size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Based in</p>
            <h4 className="mt-1 text-2xl font-semibold text-white">
              Jhansi, India
            </h4>
          </div>
          <p className="mt-auto flex items-center gap-2 text-sm text-gray-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
            </span>
            {timeFmt.format(now)} local time
          </p>
        </div>

        {/* Education */}
        <div className="flex flex-col gap-5 p-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-400/10 ring-1 ring-purple-400/30">
            <GraduationCap size={20} className="text-purple-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Studying</p>
            <h4 className="mt-1 text-2xl font-semibold text-white">
              B.Tech CSE
            </h4>
          </div>
          <div className="mt-auto">
            <p className="mb-2 text-sm text-gray-300">
              AKTU, year {degreeYear} of 4
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${degreePct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
                className="h-full rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
              />
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="flex flex-col gap-5 p-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pink-400/10 ring-1 ring-pink-400/30">
            <Briefcase size={20} className="text-pink-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Working at</p>
            <h4 className="mt-1 text-2xl font-semibold text-white">
              VisitingLink
            </h4>
          </div>
          <p className="mt-auto text-sm text-gray-300">
            Full Stack Developer, {jobText}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default InfoStrip;
