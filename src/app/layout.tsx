import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uriel Hernández — Full Stack Developer",
  description:
    "Portafolio profesional de Uriel Isaí Hernández Hernández, Ingeniero de Software Full Stack especializado en arquitecturas modernas, integración de APIs y automatización de procesos.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "Puebla"],
  authors: [{ name: "Uriel Isaí Hernández Hernández" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}