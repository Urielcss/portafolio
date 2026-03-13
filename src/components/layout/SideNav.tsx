"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Perfil" },
  { id: "experience", label: "Experiencia" },
  { id: "projects", label: "Proyectos" },
  { id: "skills", label: "Habilidades" },
  { id: "certifications", label: "Certificaciones" },
  { id: "education", label: "Formación" },
];

export default function SideNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.4 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-1">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          className="group flex items-center gap-3 py-2 px-1"
          title={label}
        >
          {/* Línea conectora arriba */}
          <div className="flex flex-col items-center gap-1">
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: active === id ? "10px" : "6px",
                height: active === id ? "10px" : "6px",
                background:
                  active === id
                    ? "var(--accent-violet)"
                    : "rgba(255,255,255,0.2)",
                boxShadow:
                  active === id ? "0 0 10px var(--accent-violet)" : "none",
              }}
            />
          </div>

          {/* Label tooltip */}
          <span
            className="text-xs font-dm opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
            style={{ color: "var(--text-secondary)" }}
          >
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}