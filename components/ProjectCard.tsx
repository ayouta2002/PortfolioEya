"use client";

import { useState } from "react";
import { ExternalLink, Github, Play, X, ChevronDown, ChevronUp, Images } from "lucide-react";
import GalleryModal from "./GalleryModal";

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  videoUrl?: string;
  videoFileUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  galleryImages?: string[];
}

interface ProjectCardProps {
  project: Project;
  translations: {
    demo: string;
    code: string;
    video: string;
    readMore?: string;
    readLess?: string;
    screenshots?: string;
    new?: string;
    team?: string;
    individual?: string;
  };
}

export default function ProjectCard({ project, translations }: ProjectCardProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const openVideo = () => {
    setIsVideoOpen(true);
  };

  const openGallery = () => {
    setIsGalleryOpen(true);
  };

  const shouldShowReadMore = project.description.length > 150;

  return (
    <>
      <div className="card-tech glass rounded-xl overflow-hidden border border-white/10 group h-full flex flex-col">
        {/* Image or Video Thumbnail */}
        <div className="relative aspect-video bg-gradient-to-br from-cyan-900/50 to-purple-900/50 overflow-hidden flex-shrink-0">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-2"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-cyan-400">
              <Play size={48} className="opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

        {/* Content */}
        <div className="p-6 relative z-10 flex flex-col flex-grow">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="text-xl font-bold text-cyan-300 group-hover:text-cyan-400 transition-all duration-300 transform group-hover:translate-x-1 line-clamp-2 flex-1">
              {project.title}
            </h3>
            {(project.id === 7 || project.id === 8 || project.id === 1|| project.id === 2|| project.id === 3|| project.id === 4|| project.id === 5|| project.id === 6) ? (
              <span className="flex-shrink-0 px-2 py-1 text-xs font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full">
                {translations.team || "Équipe"}
              </span>
            ) : (
              <span className="flex-shrink-0 px-2 py-1 text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full">
                {translations.individual || "Individuel"}
              </span>
            )}
          </div>
          <div className="mb-5 flex-grow">
            <p className={`text-black dark:text-white text-sm mt-3 leading-relaxed group-hover:text-gray-200 transition-colors duration-300 ${
              shouldShowReadMore && !isDescriptionExpanded ? 'line-clamp-3' : ''
            }`}>
              {project.description}
            </p>
            {shouldShowReadMore && (
              <button
                onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                className="mt-2 text-cyan-400 hover:text-cyan-300 text-xs font-semibold flex items-center gap-1 transition-all hover:gap-2 group/read"
              >
                {isDescriptionExpanded ? (
                  <>
                    <ChevronUp size={14} className="group-hover/read:scale-110 transition-transform" />
                    <span>{translations.readLess || "Voir moins"}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown size={14} className="group-hover/read:scale-110 transition-transform" />
                    <span>{translations.readMore || "Voir plus"}</span>
                  </>
                )}
              </button>
            )}
          </div>
          
          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-5 min-h-[60px]">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 text-xs rounded-full border border-cyan-400/30 hover:border-cyan-400/80 hover:bg-cyan-500/30 hover:scale-110 transition-all duration-300 transform hover:translate-y-[-2px] cursor-default"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10 mt-auto">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-all group/link hover:scale-110"
              >
                <ExternalLink size={18} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
                <span className="text-sm">{translations.demo}</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-all group/link hover:scale-110"
              >
                <Github size={18} className="group-hover/link:scale-125 group-hover/link:rotate-12 transition-transform duration-300" />
                <span className="text-sm">{translations.code}</span>
              </a>
            )}
            {(project.videoFileUrl || project.videoUrl) && (
              <button
                onClick={openVideo}
                className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-400 hover:text-pink-300 rounded-lg border border-pink-400/40 hover:border-pink-400/80 transition-all group/video hover:scale-110 hover:shadow-lg hover:shadow-pink-500/30 animate-pulse-glow"
              >
                <Play size={18} className="group-hover/video:scale-125 group-hover/video:rotate-12 transition-transform duration-300" />
                <span className="text-sm font-semibold">{translations.video}</span>
              </button>
            )}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <button
                onClick={openGallery}
                className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 hover:text-cyan-300 rounded-lg border border-cyan-400/40 hover:border-cyan-400/80 transition-all group/gallery hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/30"
              >
                <Images size={18} className="group-hover/gallery:scale-125 group-hover/gallery:rotate-12 transition-transform duration-300" />
                <span className="text-sm font-semibold">{translations.screenshots || "Screenshots"}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (project.videoUrl || project.videoFileUrl) && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsVideoOpen(false)}
        >
          <div className="relative w-full max-w-4xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-cyan-400 transition-all transform hover:scale-125 hover:rotate-90 bg-black/70 rounded-full p-3 backdrop-blur-sm border border-white/20 hover:border-cyan-400/50 z-10"
            >
              <X size={28} className="transition-transform duration-300" />
            </button>
            <div className="aspect-video bg-black rounded-xl overflow-hidden border-2 border-cyan-400/50 shadow-2xl shadow-cyan-500/40 animate-border-glow">
              {project.videoFileUrl ? (
                <video
                  src={project.videoFileUrl}
                  controls
                  autoPlay
                  className="w-full h-full"
                  onError={(e) => {
                    console.error("Error loading video:", e);
                  }}
                >
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              ) : project.videoUrl ? (
                <iframe
                  src={project.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={project.title}
                />
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Gallery Modal */}
      {project.galleryImages && project.galleryImages.length > 0 && (
        <GalleryModal
          images={project.galleryImages}
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          initialIndex={0}
        />
      )}
    </>
  );
}

