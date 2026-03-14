"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCalendar, FiGrid } from "react-icons/fi";
import { useEffect, useState } from "react";
import { experience } from "@/data/experience";

// ── Text Scramble Hook ──────────────────────────────────────────
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&";

function useScramble(text: string, active: boolean, delay: number = 0, speed: number = 18) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let timeout: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;

    timeout = setTimeout(() => {
      interval = setInterval(() => {
        const revealed = Math.floor(frame / 2);
        const scrambled = text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealed) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        setDisplay(scrambled);
        frame++;

        if (revealed >= text.length) {
          clearInterval(interval);
          setDisplay(text);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, active, delay, speed]);

  return display || text;
}
// ───────────────────────────────────────────────────────────────

const sectionTitle: React.CSSProperties = {
  background: "linear-gradient(135deg, #3b2dff, #8b2fff, #c084fc)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

// Componente para cada job card con scramble activado cuando entra al viewport
function JobCard({ job, index, inView }: { job: typeof experience[0]; index: number; inView: boolean }) {
  const baseDelay = index * 120;
  const role     = useScramble(job.role,    inView, baseDelay,       16);
  const company  = useScramble(job.company, inView, baseDelay + 80,  14);
  const period   = useScramble(job.period,  inView, baseDelay + 140, 14);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.13 }}
      className="flex items-stretch gap-4"
    >
      {/* Dot + línea vertical */}
      <div className="flex flex-col items-center flex-shrink-0" style={{ width: "20px" }}>
        <span
          className="animate-pulse flex-shrink-0"
          style={{
            display: "inline-block",
            width: "13px",
            height: "13px",
            borderRadius: "50%",
            background: job.current
              ? "linear-gradient(135deg, #3b2dff, #8b2fff)"
              : "rgba(139,47,255,0.5)",
            boxShadow: job.current
              ? "0 0 14px rgba(139,47,255,0.8)"
              : "0 0 8px rgba(139,47,255,0.3)",
            marginTop: "24px",
          }}
        />
        {index < experience.length - 1 && (
          <div
            className="flex-1 w-px mt-2"
            style={{
              background: "linear-gradient(to bottom, rgba(139,47,255,0.4), transparent)",
              minHeight: "40px",
            }}
          />
        )}
      </div>

      {/* Card */}
      <div
        className="flex-1 group"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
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
            background: job.current
              ? "linear-gradient(90deg, transparent, rgba(139,47,255,0.6), transparent)"
              : "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
          }}
        />

        {/* Hover border */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            borderRadius: "16px",
            boxShadow: "inset 0 0 0 1px rgba(139,47,255,0.25)",
          }}
        />

        <div className="p-7 md:p-8">

          {/* Header — rol + badge actual */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <h3
              className="font-syne font-bold text-white group-hover:text-purple-300 transition-colors duration-200 "
              style={{ fontSize: "1.15rem", lineHeight: "1.4" }}
            >
              {role}
            </h3>
            {job.current && (
              <span
                className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full flex-shrink-0"
                style={{
                  background: "rgba(139,47,255,0.15)",
                  border: "1px solid rgba(139,47,255,0.35)",
                  color: "#c084fc",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: "#c084fc" }}
                />
                Actual
              </span>
            )}
          </div>

          {/* Empresa + período */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
            <div className="flex items-center gap-1.5 text-xs" style={{ color: "#c084fc" }}>
              <FiGrid size={11} style={{ flexShrink: 0 }} />
              <span className="font-medium font-medium">{company}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
              <FiCalendar size={11} style={{ flexShrink: 0 }} />
              <span className="font-mono">{period}</span>
            </div>
          </div>

          {/* Separador */}
          <div className="w-full h-px mb-6" style={{ background: "rgba(255,255,255,0.05)" }} />

          {/* Bullets */}
          <ul className="flex flex-col gap-4">
            {job.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm"
                style={{ color: "rgba(255,255,255,0.55)", lineHeight: "1.85" }}
              >
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "0.5em",
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: "#8b2fff",
                    opacity: 0.7,
                    flexShrink: 0,
                  }}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
 // const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
const { ref, inView } = useInView({ 
  threshold: 0.05, 
  triggerOnce: true,
  fallbackInView: true  // ← esto es el fix clave para Netlify/SSR
});
  const title = useScramble("Trayectoria", inView, 0, 16);

  return (
    <section
      id="experience"
      className="relative flex items-center justify-center min-h-screen"
      style={{ padding: "8rem 1.5rem" }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: "860px" }} ref={ref}>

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
            {title}
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="flex flex-col gap-8">
          {experience.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}