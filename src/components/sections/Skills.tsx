"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiTypescript, SiJavascript,
  SiHtml5, SiCss, SiTailwindcss, SiBootstrap, SiVuedotjs, SiAngular,
  SiPython, SiPhp, SiFlask, SiFastapi, SiGraphql,
  SiPostgresql, SiMysql, SiMongodb, SiSqlite,
  SiDocker, SiGit, SiGithub, SiLinux,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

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

interface Tech { name: string; icon: React.ElementType; color: string; }
interface Category { label: string; techs: Tech[]; }

const categories: Category[] = [
  {
    label: "FRONTEND",
    techs: [
      { name: "HTML5",      icon: SiHtml5,       color: "#e34f26" },
      { name: "CSS3",       icon: SiCss,         color: "#264de4" },
      { name: "JavaScript", icon: SiJavascript,  color: "#f7df1e" },
      { name: "TypeScript", icon: SiTypescript,  color: "#3178c6" },
      { name: "React",      icon: SiReact,       color: "#61dafb" },
      { name: "Next.js",    icon: SiNextdotjs,   color: "#ffffff" },
      { name: "Vue.js",     icon: SiVuedotjs,    color: "#42b883" },
      { name: "Angular",    icon: SiAngular,     color: "#dd0031" },
      { name: "Tailwind",   icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Bootstrap",  icon: SiBootstrap,   color: "#7952b3" },
    ],
  },
  {
    label: "BACKEND & APIs",
    techs: [
      { name: "Node.js",  icon: SiNodedotjs,   color: "#68a063" },
      { name: "Python",   icon: SiPython,      color: "#3572a5" },
      { name: "PHP",      icon: SiPhp,         color: "#a07cca" },
      { name: "C#",       icon: TbBrandCSharp, color: "#b07fd4" },
      { name: "Flask",    icon: SiFlask,       color: "#ffffff"  },
      { name: "FastAPI",  icon: SiFastapi,     color: "#009688" },
      { name: "GraphQL",  icon: SiGraphql,     color: "#e10098" },
    ],
  },
  {
    label: "BASES DE DATOS",
    techs: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4f8cc9" },
      { name: "MySQL",      icon: SiMysql,      color: "#00a1c9" },
      { name: "MongoDB",    icon: SiMongodb,    color: "#4db33d" },
      { name: "SQLite",     icon: SiSqlite,     color: "#003b57" },
    ],
  },
  {
    label: "CLOUD & DEVOPS",
    techs: [
      { name: "Docker", icon: SiDocker, color: "#2496ed" },
      { name: "Git",    icon: SiGit,    color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff"  },
      { name: "Linux",  icon: SiLinux,  color: "#fcc624" },
    ],
  },
];

const dotColors = ["#ff5f57", "#ffbd2e", "#28c840"];

export default function Skills() {
  //const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const { ref, inView } = useInView({ 
  threshold: 0.05, 
  triggerOnce: true,
  fallbackInView: true  // ← esto es el fix clave para Netlify/SSR
});

  const titulo = useScramble("Habilidades Técnicas", inView, 0, 35);

  return (
    <section
      id="skills"
      className="relative flex items-center justify-center min-h-screen"
      style={{ padding: "8rem 1.5rem" }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: "1152px" }} ref={ref}>

        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-24 text-center lg:text-left"
        >
          <h2
            className="font-syne font-extrabold"
            style={{ ...sectionTitle, fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
          >
            {titulo}
          </h2>
        </motion.div>

        {/* Grid de ventanas */}
        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
            justifyItems: "center",
          }}
        >
          {categories.map((cat, catIndex) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + catIndex * 0.12 }}
              className="w-full"
              style={{ maxWidth: "340px" }}
            >
              <div
                className="flex flex-col h-full"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  borderRadius: "16px",
                  position: "relative",
                }}
              >
                {/* Glow top */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background: "linear-gradient(90deg, transparent, rgba(139,47,255,0.5), transparent)",
                  }}
                />

                {/* Barra terminal */}
                <div
                  className="flex items-center gap-2 px-4 py-3"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "16px 16px 0 0",
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    {dotColors.map((c) => (
                      <div
                        key={c}
                        style={{
                          width: "11px",
                          height: "11px",
                          borderRadius: "50%",
                          background: c,
                          opacity: 0.85,
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className="font-syne font-bold tracking-widest ml-2"
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.65rem" }}
                  >
                    {cat.label}
                  </span>
                </div>

                {/* Grid de iconos con float */}
                <div style={{ padding: "24px 20px" }}>
                  <div className="grid grid-cols-3 gap-x-4 gap-y-6">
                    {cat.techs.map((tech, techIndex) => {
                      const Icon = tech.icon;
                      // Cada icono flota con duración y delay únicos
                      const floatDuration = 2.5 + (techIndex % 4) * 0.4;
                      const floatDelay   = (techIndex % 5) * 0.3;
                      return (
                        <div
                          key={tech.name}
                          className="flex flex-col items-center gap-2"
                        >
                          <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                              duration: floatDuration,
                              delay: floatDelay,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            whileHover={{ scale: 1.18,}}
                            className="flex items-center justify-center rounded-2xl cursor-default"
                            style={{
                              width: "52px",
                              height: "52px",
                              background: `${tech.color}15`,
                              border: `1px solid ${tech.color}25`,
                            }}
                          >
                            <Icon size={26} style={{ color: tech.color }} />
                          </motion.div>
                          <span
                            className="text-center leading-tight"
                            style={{
                              fontSize: "0.68rem",
                              color: "rgba(255,255,255,0.45)",
                            }}
                          >
                            {tech.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}