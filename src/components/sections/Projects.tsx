"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { FiGithub, FiExternalLink, FiLock } from "react-icons/fi";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiTypescript, SiJavascript,
  SiPython, SiPhp, SiVuedotjs, SiAngular, SiTailwindcss,
  SiPostgresql, SiMysql, SiMongodb, SiDocker,
  SiGit, SiFlutter, SiFirebase, SiGraphql,
} from "react-icons/si";
import Image from "next/image";
import { projects } from "@/data/projects";

// ── Text Scramble Hook ──────────────────────────────────────────
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&";

function useScramble(text: string, active: boolean, delay = 0, speed = 35) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        const revealed = Math.floor(frame / 2);
        setDisplay(
          text.split("").map((char, i) => {
            if (char === " ") return " ";
            if (i < revealed) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          }).join("")
        );
        frame++;
        if (revealed >= text.length) {
          clearInterval(interval);
          setDisplay(text);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, active, delay, speed]);
  return display;
}
// ───────────────────────────────────────────────────────────────

const sectionTitle: React.CSSProperties = {
  background: "linear-gradient(135deg, #3b2dff, #8b2fff, #c084fc)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const techIconMap: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  "React":        { icon: SiReact,       color: "#61dafb", bg: "rgba(97,218,251,0.12)"  },
  "Next.js":      { icon: SiNextdotjs,   color: "#ffffff", bg: "rgba(255,255,255,0.1)"  },
  "Node.js":      { icon: SiNodedotjs,   color: "#68a063", bg: "rgba(104,160,99,0.12)"  },
  "TypeScript":   { icon: SiTypescript,  color: "#3178c6", bg: "rgba(49,120,198,0.15)"  },
  "JavaScript":   { icon: SiJavascript,  color: "#f7df1e", bg: "rgba(247,223,30,0.12)"  },
  "Python":       { icon: SiPython,      color: "#3572a5", bg: "rgba(53,114,165,0.15)"  },
  "PHP":          { icon: SiPhp,         color: "#a07cca", bg: "rgba(160,124,202,0.12)" },
  "Vue.js":       { icon: SiVuedotjs,    color: "#42b883", bg: "rgba(66,184,131,0.12)"  },
  "Angular":      { icon: SiAngular,     color: "#dd0031", bg: "rgba(221,0,49,0.12)"    },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38bdf8", bg: "rgba(56,189,248,0.12)"  },
  "PostgreSQL":   { icon: SiPostgresql,  color: "#4f8cc9", bg: "rgba(79,140,201,0.12)"  },
  "MySQL":        { icon: SiMysql,       color: "#00a1c9", bg: "rgba(0,161,201,0.12)"   },
  "MongoDB":      { icon: SiMongodb,     color: "#4db33d", bg: "rgba(77,179,61,0.12)"   },
  "Docker":       { icon: SiDocker,      color: "#2496ed", bg: "rgba(36,150,237,0.12)"  },
  "Git":          { icon: SiGit,         color: "#f05032", bg: "rgba(240,80,50,0.12)"   },
  "Flutter":      { icon: SiFlutter,     color: "#54c5f8", bg: "rgba(84,197,248,0.12)"  },
  "Firebase":     { icon: SiFirebase,    color: "#ffca28", bg: "rgba(255,202,40,0.12)"  },
  "GraphQL":      { icon: SiGraphql,     color: "#e10098", bg: "rgba(225,0,152,0.12)"   },
};

export default function Projects() {
  //const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const { ref, inView } = useInView({ 
  threshold: 0.05, 
  triggerOnce: true,
  fallbackInView: true  // ← esto es el fix clave para Netlify/SSR
});

  const titulo = useScramble("Proyectos", inView, 0, 35);

  return (
    <section
      id="projects"
      className="relative flex items-center justify-center min-h-screen py-32"
      style={{ padding: "8rem 1.5rem" }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: "1152px" }} ref={ref}>

        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center lg:text-left"
        >
          <h2
            className="font-syne font-extrabold"
            style={{ ...sectionTitle, fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
          >
            {titulo}
          </h2>
        </motion.div>

        {/* Grid */}
        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            justifyItems: "center",
          }}
        >
          {projects.map((project, index) => (
            // Wrapper float — solo flotado, sin afectar la card
            <motion.div
              key={project.id}
              className="w-full flex justify-center"
              style={{ maxWidth: "400px" }}
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 3 + index * 0.5,
                delay: index * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Card — animación de entrada separada */}
              <motion.div
                className="group flex flex-col w-full"
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.12 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  borderRadius: "18px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* Glow top */}
                <div
                  className="absolute top-0 left-0 right-0 h-px z-10"
                  style={{
                    background: "linear-gradient(90deg, transparent, rgba(139,47,255,0.6), transparent)",
                  }}
                />

                {/* Hover border */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
                  style={{
                    borderRadius: "18px",
                    boxShadow: "inset 0 0 0 1px rgba(139,47,255,0.3)",
                  }}
                />

                {/* Imagen */}
                <div className="relative w-full overflow-hidden flex-shrink-0" style={{ height: "200px" }}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ background: "linear-gradient(135deg, #0d0f2b 0%, #1a1040 50%, #0a0b1e 100%)" }}
                    >
                      <span
                        className="font-syne font-extrabold"
                        style={{ fontSize: "5rem", color: "rgba(139,47,255,0.2)", lineHeight: 1 }}
                      >
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(10,11,30,0.9) 100%)" }}
                  />
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-6">

                  <h3
                    className="font-syne font-bold text-white mb-3"
                    style={{ fontSize: "1.05rem", lineHeight: "1.4" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-sm mb-6 flex-1"
                    style={{ color: "rgba(255,255,255,0.55)", lineHeight: "1.75" }}
                  >
                    {project.description}
                  </p>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techs.map((tech) => {
                      const entry = techIconMap[tech];
                      if (!entry) return (
                        <span
                          key={tech}
                          className="text-xs px-2.5 py-1 rounded-lg"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "rgba(255,255,255,0.4)",
                          }}
                        >
                          {tech}
                        </span>
                      );
                      const Icon = entry.icon;
                      return (
                        <div
                          key={tech}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-transform duration-200 hover:scale-105"
                          style={{
                            background: entry.bg,
                            border: `1px solid ${entry.color}30`,
                            color: entry.color,
                          }}
                        >
                          <Icon size={13} style={{ flexShrink: 0 }} />
                          <span>{tech}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="w-full h-px mb-5" style={{ background: "rgba(255,255,255,0.06)" }} />

                  {!project.link && !project.repo && (
                    <div
                      className="flex items-center gap-2 text-xs mb-4 px-3 py-2 rounded-lg"
                      style={{
                        background: "rgba(139,47,255,0.06)",
                        border: "1px solid rgba(139,47,255,0.15)",
                        color: "rgba(192,132,252,0.5)",
                        fontStyle: "italic",
                      }}
                    >
                      <FiLock size={11} style={{ flexShrink: 0 }} />
                      Proyecto interno — no disponible para visualización
                    </div>
                  )}

                  <div className="flex gap-3">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:opacity-80"
                        style={{ background: "linear-gradient(135deg, #3b2dff, #8b2fff)", color: "#fff" }}
                      >
                        <FiExternalLink size={14} />
                        Ver Proyecto
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:opacity-80 ${!project.link ? "flex-1" : "px-4"}`}
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "rgba(255,255,255,0.65)",
                        }}
                      >
                        <FiGithub size={14} />
                        {!project.link && <span>Ver Código</span>}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}