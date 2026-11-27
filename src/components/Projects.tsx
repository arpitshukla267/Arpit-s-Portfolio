import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/projects";

const Projects: React.FC = () => {
  return (
    <section className="relative py-20 text-white bg-[#000000]" id="projects">
      <div className="container mx-auto max-w-5xl">
        {/* Sticky Heading */}
        <div className="sticky top-12 px-2 z-20 bg-[#000000] py-6 lg:pt-8 lg:pb-4">
          <div
            className="absolute bottom-[-2rem] md:bottom-[-2rem] w-[95%] mx-auto lg:w-full h-[2rem]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0, 0, 0, 1) 40%, rgba(0, 0, 0, 0) 100%)",
            }}
          />
          <div className="flex flex-col items-center text-center">
            <motion.span
              className="text-md lg:text-base poppins-semibold pb-2 font-semibold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ fontFamily: "Adieu-Regular, sans-serif" }}
            >
              MY WORK
            </motion.span>

            <motion.h2
              className="text-3xl lg:text-4xl poppins-bold pb-2 2xl:text-5xl font-medium px-2 mb-2 max-w-6xl mx-auto leading-[1.05] bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ fontFamily: "Adieu-Regular, sans-serif" }}
            >
              Featured Projects
            </motion.h2>

            <motion.p
              className="paragraph max-w-3xl manrope-medium text-neutral-400 text-base lg:text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              A selection of my recent work, showcasing my expertise in web
              development, design, and problem-solving.
            </motion.p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="space-y-10 mt-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative h-80 lg:h-[25rem] rounded-2xl overflow-hidden shadow-lg group w-[90%] lg:w-[80%] mx-auto"
              style={{
                backgroundImage: `url(${project.image})`,
                backgroundSize: "cover",
                // Har project ke data se: "top" | "center" | "bottom" | "50% 20%" etc.
                backgroundPosition: project.imagePosition ?? "center",
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 lg:opacity-0 lg:group-hover:opacity-100 opacity-100 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-all duration-300" />

              {/* Text content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-6 transition-all duration-500 ease-in-out bg-gradient-to-t from-black/70 via-black/20 to-transparent translate-y-0 lg:group-hover:translate-y-0">
                {/* <span className="text-sm font-medium mb-2 bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
                  {project.category}
                </span> */}
                <h3 className="text-lg leading-tight lg:text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-300 mt-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs border border-neutral-700 bg-neutral-900/60 px-2 py-1 rounded-full text-neutral-200 hover:border-purple-400 hover:text-purple-300 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-400 to-blue-400 text-black p-1 lg:p-2 max-w-[40px] rounded-full absolute lg:bottom-6 bottom-3 lg:right-6 right-3 flex items-center gap-2 font-medium montserrat overflow-hidden lg:group-hover:max-w-[150px] group-hover:gap-1 transition-all duration-300 ease-in-out whitespace-nowrap"
                >
                  <ArrowUpRight className="min-w-4 min-h-4 lg:min-w-6 lg:min-h-6" />
                  <span className="text-[15px] pr-1 whitespace-nowrap hidden lg:block">
                    Live Link
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center items-center mt-8">
        <a
          href="https://github.com/arpitshukla267"
          className="rounded-3xl px-4 py-2 text-sm lg:text-base flex items-center gap-2 border border-neutral-700 hover:border-purple-400 transition-all duration-300 box-shadow bg-gradient-to-r from-purple-400/10 to-blue-400/10 hover:from-purple-400 hover:to-blue-400 hover:text-black"
        >
          View All Projects <Github className="w-4 h-4 lg:w-5 lg:h-5" />
        </a>
      </div>
    </section>
  );
};

export default Projects;
