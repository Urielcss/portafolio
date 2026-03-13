"use client";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      {/* Orbs de luz */}
      <div
        className="absolute rounded-full"
        style={{
          width: "500px",
          height: "500px",
          top: "-120px",
          left: "-100px",
          background: "radial-gradient(circle, rgba(59,45,255,0.25) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: "400px",
          height: "400px",
          top: "30%",
          right: "-80px",
          background: "radial-gradient(circle, rgba(139,47,255,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: "350px",
          height: "350px",
          bottom: "10%",
          left: "35%",
          background: "radial-gradient(circle, rgba(45,156,255,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Grid sutil */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Viñeta en los bordes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(6,7,26,0.8) 100%)",
        }}
      />
    </div>
  );
}