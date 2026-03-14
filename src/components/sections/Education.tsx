"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { FiCalendar, FiGrid } from "react-icons/fi";
import { education } from "@/data/education";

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

export default function Education() {
  //const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const { ref, inView } = useInView({ 
  threshold: 0.05, 
  triggerOnce: true,
  fallbackInView: true  // ← esto es el fix clave para Netlify/SSR
});

  const titulo = useScramble("Formación Académica", inView, 0, 35);

  return (
    <section
      id="education"
      className="relative flex items-center justify-center min-h-screen"
      style={{ padding: "8rem 1.5rem" }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: "900px" }} ref={ref}>

        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-24 text-center lg:text-left"
        >
          <p
            className="text-xs font-medium tracking-[4px] mb-3 uppercase"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            
          </p>
          <h2
            className="font-syne font-extrabold"
            style={{ ...sectionTitle, fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
          >
            {titulo}
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="flex flex-col gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.15 }}
              className="group flex items-stretch gap-0"
            >
              {/* Dot + línea */}
              <div className="flex flex-col items-center flex-shrink-0" style={{ width: "40px" }}>
                <div
                  className="animate-pulse flex-shrink-0"
                  style={{
                    width: "13px",
                    height: "13px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #3b2dff, #8b2fff)",
                    boxShadow: "0 0 12px rgba(139,47,255,0.7)",
                    marginTop: "24px",
                  }}
                />
                {index < education.length - 1 && (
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
                    background: "linear-gradient(90deg, transparent, rgba(139,47,255,0.4), transparent)",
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

                {/* Contenido — dos columnas en desktop */}
                <div className="flex flex-col md:flex-row">

                  {/* Columna izquierda */}
                  <div
                    className="flex flex-col justify-center p-6 md:p-8 pt-7 md:pt-8 md:border-r"
                    style={{
                      minWidth: "220px",
                      maxWidth: "260px",
                      borderColor: "rgba(255,255,255,0.06)",
                    }}
                  >
                    <span
                      className="text-xs font-bold tracking-widest px-2.5 py-1 rounded-lg uppercase mb-4 self-start"
                      style={{
                        background: "rgba(139,47,255,0.1)",
                        border: "1px solid rgba(139,47,255,0.2)",
                        color: "#c084fc",
                      }}
                    >
                      {edu.type}
                    </span>

                    <h3
                      className="font-syne font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-200"
                      style={{ fontSize: "1rem", lineHeight: "1.5" }}
                    >
                      {edu.degree}
                    </h3>

                    <div
                      className="flex items-center gap-2 text-xs mb-2"
                      style={{ color: "rgba(255,255,255,0.4)" }}
                    >
                      <FiGrid size={12} style={{ flexShrink: 0 }} />
                      <span>{edu.school}</span>
                    </div>

                    <div
                      className="flex items-center gap-2 text-xs"
                      style={{ color: "rgba(255,255,255,0.4)" }}
                    >
                      <FiCalendar size={12} style={{ flexShrink: 0 }} />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  {/* Columna derecha — descripción */}
                  <div className="flex-1 flex items-center p-6 md:p-8">
                    {edu.description ? (
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "rgba(255,255,255,0.5)", lineHeight: "1.8" }}
                      >
                        {edu.description}
                      </p>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full animate-pulse"
                          style={{ background: "#4ade80", flexShrink: 0 }}
                        />
                        <span className="text-sm font-medium" style={{ color: "#4ade80" }}>
                          {edu.status}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-24"
        >
          <div
            className="w-full h-px mb-8"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(139,47,255,0.3), transparent)",
            }}
          />
        </motion.div>

      </div>
    </section>
  );
}