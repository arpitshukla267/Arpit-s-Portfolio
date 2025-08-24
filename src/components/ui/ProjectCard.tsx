import React from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';
import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, isVisible }) => {
  const delay = 200 + index * 150;

  return (
    <div
      className={`
        group relative rounded-2xl overflow-hidden 
        bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 
        border border-gray-700 shadow-lg
        transition-all duration-500 
        hover:scale-[1.03] hover:shadow-2xl
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image Section */}
      <div className="relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-56 sm:h-64 object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Category Badge */}
        <span className="absolute top-4 left-4 px-3 py-1 bg-blue-500/90 text-white text-xs sm:text-sm font-semibold rounded-full shadow-lg backdrop-blur-sm">
          {project.category}
        </span>

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col items-center sm:items-start">
        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 text-center sm:text-left">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm sm:text-base mb-4 text-center sm:text-left">
          {project.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-3 mb-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium rounded-full hover:from-blue-400 hover:to-purple-400 transition-all"
            >
              <ExternalLink size={16} />
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-full hover:bg-gray-600 transition-all"
            >
              <Github size={16} />
              Code
            </a>
          )}
          <button className="flex items-center gap-1 px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-500 transition-all">
            <Eye size={16} />
            Preview
          </button>
        </div>

        {/* Technology Tags */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-gray-800/70 text-gray-300 text-xs rounded-full border border-gray-700 hover:border-blue-400 transition-all"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
