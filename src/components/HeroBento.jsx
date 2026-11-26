import { useRef, useState, useCallback } from "react";
import {
  ArrowDown,
  MapPin,
  Clock,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useLang } from "../context/LanguageContext";

function BentoCard({ children, className = "", spotlight = true }) {
  const cardRef = useRef(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback(
    (e) => {
      if (!cardRef.current || !spotlight) return;
      const rect = cardRef.current.getBoundingClientRect();
      setSpotlightPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    [spotlight]
  );

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`relative overflow-hidden rounded-2xl border transition-all duration-300 bg-white/70 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-white/10 backdrop-blur-md hover:border-emerald-300/50 dark:hover:border-emerald-500/30 ${className}`}
    >
      {/* Spotlight effect */}
      {spotlight && isHovering && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovering ? 1 : 0,
            background: `radial-gradient(400px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(16, 185, 129, 0.08), transparent 60%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function HeroBento() {
  const { lang } = useLang();
  const hero = portfolioData.hero[lang];
  const photo = portfolioData.hero.photo;
  const status = portfolioData.status[lang];
  const about = portfolioData.about[lang];

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 auto-rows-auto">
          {/* Main Hero Card */}
          <BentoCard className="md:col-span-6 lg:col-span-8 p-8 md:p-10 animate-fade-in-up">
            <div className="flex flex-col justify-between h-full">
              <div>
                <p className="text-sm font-mono text-emerald-600 dark:text-emerald-400 mb-3">
                  {hero.greeting}
                </p>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3">
                  <span className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                    {hero.name}
                  </span>
                </h1>
                <p className="text-lg md:text-xl font-semibold text-zinc-700 dark:text-zinc-300 mb-4">
                  {hero.role}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-2xl mb-6 leading-relaxed">
                  {hero.tagline}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  onClick={scrollToProjects}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
                >
                  <ArrowDown size={16} />
                  {hero.cta_projects}
                </button>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-emerald-500 flex-shrink-0" />
                    {status.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Clock size={14} className="text-emerald-500 flex-shrink-0" />
                    {status.timezone}
                  </span>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Full-Bleed Profile Photo Card */}
          <BentoCard
            spotlight={false}
            className="md:col-span-6 lg:col-span-4 p-0 min-h-[320px] animate-fade-in-up delay-100 group"
          >
            <img
              src={photo}
              alt={hero.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </BentoCard>

          {/* About Me Bento Card */}
          <BentoCard className="md:col-span-6 lg:col-span-12 p-6 md:p-8 animate-fade-in-up delay-200">
            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
              <div className="md:w-48 flex-shrink-0">
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  // 01
                </span>
                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                  {about.title}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
