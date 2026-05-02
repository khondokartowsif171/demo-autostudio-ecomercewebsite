export default function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* ── Ultra-subtle gradient orbs ── */}
      <div className="absolute inset-0">
        <div
          className="absolute top-[-30%] left-[-20%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(230,57,70,0.04) 0%, transparent 65%)",
            animation: "bg-orb-1 20s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-[-25%] right-[-15%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(244,162,97,0.03) 0%, transparent 60%)",
            animation: "bg-orb-2 25s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-[50%] left-[55%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(42,157,143,0.02) 0%, transparent 60%)",
            animation: "bg-orb-3 30s ease-in-out infinite",
          }}
        />
      </div>

      {/* ── Micro grid (almost invisible) ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 10%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 10%, transparent 70%)",
        }}
      />

      {/* ── Top accent line ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-auto-red/8 to-transparent" />

      {/* ── AUTO STUDIO Brand Watermarks ── */}
      <div className="absolute inset-0 flex items-center justify-center select-none">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute font-orbitron font-black text-[8vw] sm:text-[6vw] lg:text-[5vw] tracking-[0.3em] whitespace-nowrap"
            style={{
              color: "rgba(255,255,255,0.008)",
              animation: `bg-watermark ${25 + i * 8}s linear infinite`,
              animationDelay: `${i * -8}s`,
              top: `${25 + i * 22}%`,
              left: i === 0 ? "-5%" : i === 1 ? "10%" : "5%",
              transform: i === 1 ? "scaleX(-1)" : "none",
            }}
          >
            AUTO STUDIO
          </span>
        ))}
      </div>

      {/* ── Subtle corner vignette ── */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 50%, rgba(10,10,10,0.4) 100%)",
        }}
      />
    </div>
  );
}
