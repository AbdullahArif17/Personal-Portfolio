"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, Grid, List } from "lucide-react";
import { client, urlFor, featuredProjectsQuery } from "@/sanity/lib/sanity";
import type { SanityProject } from "@/types/sanity";

// The portfolio owns the selection and order. Sanity supplies matching project images.
const featuredProjects: (SanityProject & {
  preview?: { src: string; alt: string };
})[] = [
  {
    _id: "openscout",
    title: "OpenScout Intelligence",
    description: "Football scouting dashboard with player similarity rankings, interactive shot maps, and live match analysis.",
    technologies: ["Rust", "Axum", "PostgreSQL", "Next.js", "Python"],
    preview: {
      src: "/projects/openscout-dashboard.webp",
      alt: "OpenScout Intelligence dashboard with football scouting data and charts",
    },
    githubUrl: "https://github.com/AbdullahArif17/openscout-intelligence",
    featured: true,
    order: 1,
  },
  {
    _id: "markwise",
    title: "Markwise OMR",
    description: "Grades scanned answer sheets with OpenCV, flags low-confidence scans for review, and exports class results as CSV.",
    technologies: ["Next.js", "FastAPI", "OpenCV", "PostgreSQL"],
    preview: {
      src: "/projects/markwise-dashboard.webp",
      alt: "Markwise OMR admin dashboard with exam statistics and exam cards",
    },
    githubUrl: "https://github.com/AbdullahArif17/OMR-project",
    liveUrl: "https://omr-project-rosy.vercel.app/",
    featured: true,
    order: 2,
  },
  {
    _id: "taskflow",
    title: "TaskFlow AI",
    preview: {
      src: "/projects/taskflow-landing.webp",
      alt: "TaskFlow AI landing page with a visual task planning workflow",
    },
    description: "Turns goals into actionable plans with Gemini and tracks progress in a dashboard with Supabase persistence and Stripe subscriptions.",
    technologies: ["Next.js", "FastAPI", "Supabase", "Gemini", "Stripe"],
    githubUrl: "https://github.com/AbdullahArif17/taskflow-ai",
    liveUrl: "https://taskflow-ai-swart.vercel.app/",
    featured: true,
    order: 3,
  },
  {
    _id: "robotics-book",
    title: "Humanoid & Robotics Book",
    description: "Interactive textbook on ROS 2 and robotics simulation with a retrieval-based assistant that answers questions about the text.",
    technologies: ["Docusaurus", "TypeScript", "Python", "Qdrant"],
    githubUrl: "https://github.com/AbdullahArif17/Humanoid_And_Robotis_Book",
    liveUrl: "https://humanoid-and-robotis-book-hackathon.vercel.app/",
    featured: true,
    order: 4,
  },
  {
    _id: "seat-selector",
    title: "Smart Seat Selector",
    preview: {
      src: "/projects/smart-seat-selector.webp",
      alt: "Smart Seat Selector seating map with available and booked seats",
    },
    description: "Seat booking app that puts Python data structures to work in hall layouts, seat selection, and reservations backed by Neon.",
    technologies: ["Next.js", "TypeScript", "FastAPI", "Neon"],
    githubUrl: "https://github.com/AbdullahArif17/smart-seat-selector",
    liveUrl: "https://smart-seat-selector.vercel.app/",
    featured: true,
    order: 5,
  },
  {
    _id: "timeless",
    title: "Timeless Collections",
    preview: {
      src: "/projects/timeless-collections.webp",
      alt: "Timeless Collections fragrance storefront homepage",
    },
    description: "Fragrance storefront with a Sanity-powered catalog, product search, a shopping cart, and customer accounts.",
    technologies: ["Next.js", "TypeScript", "Sanity", "NextAuth.js"],
    githubUrl: "https://github.com/AbdullahArif17/timeless-fragrance",
    liveUrl: "https://timeless-fragrance.vercel.app/",
    featured: true,
    order: 6,
  },
];

function repositoryKey(url?: string) {
  return url?.replace(/\/$/, "").toLowerCase();
}

export default function Projects() {
  const [projects, setProjects] = useState(featuredProjects);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [showGrid, setShowGrid] = useState(true);

  useEffect(() => {
    let active = true;
    client.fetch<SanityProject[]>(featuredProjectsQuery).then((data) => {
      if (!active) return;
      const images = new Map(data.map((project) => [repositoryKey(project.githubUrl), project.image]));
      setProjects(featuredProjects.map((project) => ({
        ...project,
        image: images.get(repositoryKey(project.githubUrl)),
      })));
    }).catch((error) => {
      console.error("Error fetching project images from Sanity:", error);
    });
    return () => { active = false; };
  }, []);

  const activeProject = projects[activeProjectIndex];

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
              {projects.map((project, index) => {
                const preview = project.preview ?? (project.image?.asset?._ref
                  ? { src: urlFor(project.image).width(800).height(500).quality(90).url(), alt: project.title }
                  : undefined);
                return (
                  <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="flex flex-col border border-zinc-800 bg-[#0a0a0c] rounded-xl overflow-hidden hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] hover:border-zinc-700 transition duration-300"
                  >
                    {/* Image Header with standard dynamic gradient bg */}
                    <div className="relative aspect-[16/10] bg-gradient-to-tr from-zinc-950 to-zinc-900 border-b border-zinc-800 overflow-hidden group">
                      {preview ? (
                        <Image
                          src={preview.src}
                          alt={preview.alt}
                          fill
                          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${project.preview ? "object-top" : ""}`}
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        /* Modern CSS vector mock background */
                        <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6]/10 to-indigo-900/10 flex items-center justify-center p-6">
                          <span aria-hidden="true" className="text-center text-2xl font-black uppercase tracking-tight text-violet-200">
                            {project.title}
                          </span>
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
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
