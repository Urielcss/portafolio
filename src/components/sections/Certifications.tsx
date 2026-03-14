"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { FiExternalLink, FiCalendar, FiGrid, FiHash } from "react-icons/fi";
import Image from "next/image";
import { certifications } from "@/data/certifications";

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

export default function Certifications() {
  //const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const { ref, inView } = useInView({ 
  threshold: 0.05, 
  triggerOnce: true,
  fallbackInView: true  // ← esto es el fix clave para Netlify/SSR
});

  const titulo = useScramble("Certificaciones", inView, 0, 35);

  return (
    <section
      id="certifications"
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

        {/* Grid */}
        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
            justifyItems: "center",
          }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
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
            <motion.div
              className="group w-full"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
            >
              <div
                className="flex flex-col h-full"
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
                    background: "linear-gradient(90deg, transparent, rgba(139,47,255,0.5), transparent)",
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

                {/* Header con logo */}
                <div
                  className="relative flex items-center justify-center"
                  style={{
                    height: "130px",
                    background: "rgba(255,255,255,0.025)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {/* Badge completado */}
                  <div
                    className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-medium z-10"
                    style={{
                      background: "rgba(40,200,100,0.12)",
                      border: "1px solid rgba(40,200,100,0.25)",
                      color: "#4ade80",
                    }}
                  >
                    Completado
                  </div>

                  {/* Logo */}
                  {cert.logo ? (
                    <div className="relative" style={{ height: "70px", width: "180px" }}>
                      <Image
                        src={cert.logo}
                        alt={cert.issuer}
                        fill
                        className="object-contain"
                        style={{ filter: "brightness(1.1)", mixBlendMode: "screen" }}
                      />
                    </div>
                  ) : (
                    <span
                      className="font-syne font-extrabold"
                      style={{
                        fontSize: "1.5rem",
                        color: "rgba(255,255,255,0.15)",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {cert.issuer}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-7">

                  {/* Categoría */}
                  {cert.category && (
                    <div className="mb-4">
                      <span
                        className="text-xs font-bold tracking-widest px-2.5 py-1 rounded-lg uppercase"
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "rgba(255,255,255,0.4)",
                        }}
                      >
                        {cert.category}
                      </span>
                    </div>
                  )}

                  {/* Título */}
                  <h3
                    className="font-syne font-bold text-white mb-6 group-hover:text-purple-300 transition-colors duration-200"
                    style={{ fontSize: "1.05rem", lineHeight: "1.5" }}
                  >
                    {cert.name}
                  </h3>

                  {/* Meta */}
                  <div className="flex flex-col gap-3 mb-7">
                    <div className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                      <FiGrid size={13} style={{ flexShrink: 0 }} />
                      <span>{cert.issuer}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                      <FiCalendar size={13} style={{ flexShrink: 0 }} />
                      <span>{cert.year}</span>
                    </div>
                    {cert.credentialId && (
                      <div className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.25)" }}>
                        <FiHash size={13} style={{ flexShrink: 0 }} />
                        <span className="font-mono truncate" style={{ maxWidth: "220px" }}>
                          {cert.credentialId}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Separador */}
                  <div className="w-full h-px mb-6 mt-auto" style={{ background: "rgba(255,255,255,0.06)" }} />

                  {/* Botón */}
                  {cert.credential ? (
                    <a
                      href={cert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:opacity-80"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "rgba(255,255,255,0.6)",
                      }}
                    >
                      <FiExternalLink size={14} />
                      Validar credencial
                    </a>
                  ) : (
                    <div
                      className="w-full flex items-center justify-center py-3 rounded-xl text-sm"
                      style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.05)",
                        color: "rgba(255,255,255,0.2)",
                        fontStyle: "italic",
                      }}
                    >
                      Sin credencial pública
                    </div>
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