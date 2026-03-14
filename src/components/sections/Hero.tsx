"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload } from "react-icons/fi";

const linkStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "var(--text-secondary)",
};

const cvStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #3b2dff, #8b2fff)",
  color: "#fff",
};

const tagStyle: React.CSSProperties = {
  background: "rgba(139,47,255,0.12)",
  border: "1px solid rgba(139,47,255,0.3)",
};

const nameGradient: React.CSSProperties = {
  background: "linear-gradient(135deg, #3b2dff, #8b2fff, #c084fc)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const ringStyle: React.CSSProperties = {
  background: "conic-gradient(from 0deg, transparent 70%, #8b2fff, transparent)",
  margin: "-4px",
  animationDuration: "6s",
};

const photoWrapperStyle: React.CSSProperties = {
  width: "clamp(220px, 30vw, 300px)",
  height: "clamp(220px, 30vw, 300px)",
  border: "2px solid rgba(139,47,255,0.4)",
};

const photoInnerStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #0d0f2b 0%, #1a1040 50%, #0d0f2b 100%)",
  color: "var(--accent-soft)",
};

const glowStyle: React.CSSProperties = {
  background: "radial-gradient(circle, rgba(139,47,255,0.3) 0%, transparent 70%)",
  filter: "blur(20px)",
  transform: "scale(1.2)",
};

export default function Hero() {
  return (
    <section id="hero" className="relative flex items-center justify-center min-h-screen px-6">
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Foto — arriba centrada en móvil, derecha en desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full animate-spin" style={ringStyle} />
            <div className="relative rounded-full overflow-hidden" style={photoWrapperStyle}>
            


<Image
  src="/images/yp.jpg"
  alt="Uriel Isai Hernández"
  fill
  className="object-cover"
/>
            </div>
            <div className="absolute inset-0 rounded-full -z-10" style={glowStyle} />
          </div>
        </motion.div>

        {/* Texto — abajo centrado en móvil, izquierda en desktop */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left lg:order-1"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={tagStyle}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--accent-violet)" }} />
            <span className="text-sm" style={{ color: "var(--accent-soft)" }}>
              Full Stack Developer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-syne font-extrabold leading-tight mb-3"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}
          >
            Uriel Isaí
            <br />
            <span style={nameGradient}>Hernández</span>
            <br/>
            <span style={nameGradient}>Hernández</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg font-medium mb-4"
            style={{ color: "var(--text-secondary)" }}
          >
            
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-base leading-relaxed mb-8 max-w-md"
            style={{ color: "var(--text-muted)" }}
          >
            Ingeniero de Software especializado en arquitecturas modernas,
            integración de APIs y automatización de procesos. Orientado a la
            mejora continua y buenas prácticas de desarrollo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start items-center gap-3"
          >
            <a
              href="https://github.com/Urielcss"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 hover:scale-105"
              style={linkStyle}
            >
              <FiGithub size={16} />
              <span className="text-sm">GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/uriel-isai-hernandez-hernandez/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 hover:scale-105"
              style={linkStyle}
            >
              <FiLinkedin size={16} />
              <span className="text-sm">LinkedIn</span>
            </a>

            <a
              href="mailto:Uriel108hernandez@gmail.com"
              className="flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 hover:scale-105"
              style={linkStyle}
            >
              <FiMail size={16} />
              <span className="text-sm">Email</span>
            </a>

            <a
              href="/docs/CV.pdf"
              download
              className="flex items-center gap-2 px-5 py-2 rounded-full font-medium transition-all duration-200 hover:scale-105 hover:opacity-90"
              style={cvStyle}
            >
              <FiDownload size={16} />
              <span className="text-sm">Descargar CV</span>
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}