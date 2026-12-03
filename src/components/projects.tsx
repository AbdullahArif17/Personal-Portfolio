"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, Grid, List } from "lucide-react";
import { client, urlFor, featuredProjectsQuery } from "@/sanity/lib/sanity";
import type { SanityProject } from "@/types/sanity";

// Keep the featured projects available when the Sanity request fails.
const fallbackProjects: SanityProject[] = [
  {
    _id: "e-shop",
    title: "E-Shop & Cart Experience",
    description: "A mobile-first store with a product catalog, shopping cart, checkout, and order confirmation.",
    technologies: ["Next.js", "Tailwind CSS", "Sanity", "Figma"],
    githubUrl: "https://github.com/AbdullahArif17/Hackathon3",
    liveUrl: "https://hackathon3-snowy-alpha.vercel.app/",
    featured: true,
    order: 1,
  },
  {
    _id: "resume-builder",
    title: "Resume Builder",
    description: "Build a resume with a live preview, toggle sections, and export the result as a PDF.",
    technologies: ["TypeScript", "JavaScript", "CSS", "HTML"],
    githubUrl: "https://github.com/AbdullahArif17/Hackathon",
    liveUrl: "https://hackathon-xi-woad.vercel.app/",
    featured: true,
    order: 2,
  },
  {
    _id: "sanity-blog",
    title: "Sanity-Powered Blog",
    description: "A responsive blog with a Sanity Studio editing workflow, live previews, and static pages.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity"],
    githubUrl: "https://github.com/AbdullahArif17/Sanity-CMS-Blog",
    liveUrl: "https://blog-sanity-beryl.vercel.app/",
    featured: true,
    order: 3,
  },
  {
    _id: "weather-widget",
    title: "Weather Widget",
    description: "A responsive widget that shows current conditions and an hourly forecast.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Weather API"],
    githubUrl: "https://github.com/AbdullahArif17/Weather-Widget",
    liveUrl: "https://weather-widget-eight-theta.vercel.app/",
    featured: true,
    order: 4,
  },
  {
    _id: "robotics-book",
    title: "Humanoid & Robotics Book",
    description: "An interactive robotics book with a chatbot that answers questions about the text.",
    technologies: ["Python", "TypeScript", "RAG", "CSS", "GitHub Actions"],
    githubUrl: "https://github.com/AbdullahArif17/Humanoid_And_Robotis_Book",
    liveUrl: "https://humanoid-and-robotis-book-hackathon.vercel.app/",
    featured: true,
    order: 5,
  },
  {
    _id: "ai-chatbot",
    title: "AI Chatbot",
    description: "A conversational interface built with Next.js and Google's Gemini API.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini", "Google API"],
    githubUrl: "https://github.com/AbdullahArif17/ai-chatbot",
    liveUrl: "https://ai-chatbot-beta-pearl.vercel.app/",
    featured: true,
    order: 6,
  },
];

export default function Projects() {
  const [projects, setProjects] = useState<SanityProject[]>([]);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [showGrid, setShowGrid] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await client.fetch(featuredProjectsQuery);
        if (data && data.length > 0) {
          setProjects(data);
        } else {
          setProjects(fallbackProjects);
        }
      } catch (err) {
        console.error("Error fetching projects from Sanity:", err);
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const activeProject = projects[activeProjectIndex] || fallbackProjects[0];

  return (
    <section id="projects" className="py-24 bg-black border-t border-zinc-900 overflow-hidden">
      <div className="w-[90%] max-w-[1400px] mx-auto">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8b5cf6] mb-3">
              Projects:
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              Curated Works
            </h2>
          </div>

          {/* Toggle buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowGrid(false)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border ${
                !showGrid
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-zinc-400 border-zinc-800 hover:text-white"
              }`}
            >
              <List className="h-4 w-4" /> Showcase List
            </button>
            <button
              onClick={() => setShowGrid(true)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border ${
                showGrid
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-zinc-400 border-zinc-800 hover:text-white"
              }`}
            >
              <Grid className="h-4 w-4" /> Full Grid 💡
            </button>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex h-96 flex-col items-center justify-center border border-zinc-800 bg-[#070708]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-500 border-t-white" />
            <p className="text-zinc-500 mt-4 text-sm font-semibold tracking-wider uppercase">Loading projects...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {!showGrid ? (
              /* --- SHOWCASE LIST VIEW (Ahmed Shahid Homepage Layout) --- */
              <motion.div
                key="list-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start min-h-[500px]"
              >
                {/* Left Column: Value Proposition & Active Preview */}
                <div className="space-y-10 lg:sticky lg:top-32">
                  <div className="space-y-4">
                    <p className="text-xl md:text-2xl font-bold uppercase tracking-tight text-white leading-snug">
                      Deep expertise in full-stack development, interactive interfaces and scalable APIs.
                    </p>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-lg">
                      Select a project to see its details, technologies, and links. I focus on clean code architectures and rich micro-interactions.
                    </p>
                  </div>

                  {/* Active Project Highlight Block */}
                  {activeProject && (
                    <motion.div
                      key={activeProject._id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="border border-zinc-800 bg-[#070708] p-6 space-y-4 shadow-[0_10px_30px_-15px_rgba(139,92,246,0.15)]"
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#8b5cf6]">
                        Active Showcase
                      </span>
                      <h3 className="text-lg font-black uppercase text-white tracking-wide">
                        {activeProject.title}
                      </h3>
                      <p className="text-zinc-400 text-xs leading-relaxed">
                        {activeProject.description}
                      </p>
                      
                      {/* Tech stack badge list */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {activeProject.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-[9px] font-black tracking-widest uppercase px-2.5 py-1"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-4 pt-4 border-t border-zinc-900">
                        {activeProject.liveUrl && activeProject.liveUrl !== "#" && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-white uppercase tracking-wider hover:text-[#8b5cf6] transition-colors flex items-center gap-1.5"
                          >
                            Live Demo <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        {activeProject.githubUrl && (
                          <a
                            href={activeProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-white uppercase tracking-wider hover:text-[#8b5cf6] transition-colors flex items-center gap-1.5"
                          >
                            Source <Github className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Right Column: Dynamic Project Selection List */}
                <div className="border-t border-zinc-800">
                  {projects.map((project, index) => {
                    const isActive = index === activeProjectIndex;
                    return (
                      <button
                        key={project._id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveProjectIndex(index)}
                        onMouseEnter={() => setActiveProjectIndex(index)}
                        className="w-full text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-400 py-8 border-b border-zinc-800 cursor-pointer flex items-center justify-between group transition-all duration-300 hover:pl-4"
                      >
                        <span
                          className={`text-xl md:text-2xl font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-3 ${
                            isActive
                              ? "text-[#8b5cf6] font-black"
                              : "text-zinc-500 group-hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="activeProjectDot"
                              className="inline-block w-2.5 h-2.5 rounded-full bg-[#8b5cf6] shadow-[0_0_10px_#8b5cf6]"
                              transition={{ type: "spring", stiffness: 350, damping: 28 }}
                            />
                          )}
                          {project.title}
                        </span>
                        <span className="flex items-center justify-center">
                          <ArrowUpRight
                            className={`h-6 w-6 transition-all duration-300 ${
                              isActive
                                ? "text-[#8b5cf6] rotate-45"
                                : "text-zinc-600 group-hover:text-white group-hover:rotate-45"
                            }`}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              /* --- FULL 3-COLUMN DETAILED CARD GRID VIEW (Ahmed Shahid project.html Layout) --- */
              <motion.div
                key="grid-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              >
                {projects.map((project, index) => (
                  <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="flex flex-col border border-zinc-800 bg-[#0a0a0c] rounded-xl overflow-hidden hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] hover:border-zinc-700 transition duration-300"
                  >
                    {/* Image Header with standard dynamic gradient bg */}
                    <div className="relative aspect-[16/10] bg-gradient-to-tr from-zinc-950 to-zinc-900 border-b border-zinc-800 overflow-hidden group">
                      {project.image?.asset?._ref ? (
                        <Image
                          src={urlFor(project.image).width(800).height(500).quality(90).url()!}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        /* Modern CSS vector mock background */
                        <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6]/10 to-indigo-900/10 flex items-center justify-center p-6">
                          <div className="text-center space-y-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#8b5cf6] bg-zinc-900 px-3 py-1 border border-zinc-800">
                              Mockup Preview
                            </span>
                            <h4 className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest block pt-2">
                              {project.title}
                            </h4>
                          </div>
                        </div>
                      )}

                      {/* Hover floating overlay buttons */}
                      <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                        {project.liveUrl && project.liveUrl !== "#" && (
                          <a
                            href={project.liveUrl}
                            aria-label={`Open demo for ${project.title}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/80 hover:bg-[#8b5cf6] text-white transition-colors"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            aria-label={`View source for ${project.title}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/80 hover:bg-[#8b5cf6] text-white transition-colors"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Card Description body */}
                    <div className="p-6 flex-grow flex flex-col space-y-4 justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-black uppercase tracking-wider text-white">
                          {project.title}
                        </h3>
                        <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="bg-zinc-900 text-zinc-300 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border border-zinc-800"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="bg-zinc-900 text-zinc-400 text-[9px] font-bold uppercase tracking-widest px-2 py-1 border border-zinc-800">
                            +{project.technologies.length - 5}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
