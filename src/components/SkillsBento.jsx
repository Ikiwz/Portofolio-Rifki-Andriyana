import { useRef, useState, useCallback } from "react";
import {
  Monitor,
  Server,
  Cloud,
  BarChart3,
  Cpu,
  Wrench,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useLang } from "../context/LanguageContext";

const iconMap = {
  Monitor,
  Server,
  Cloud,
  BarChart3,
  Cpu,
  Wrench,
};

function SkillCard({ category }) {
  const cardRef = useRef(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const Icon = iconMap[category.icon] || Monitor;

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative overflow-hidden rounded-2xl border bg-white/70 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-white/10 backdrop-blur-md p-6 hover:border-emerald-300/50 dark:hover:border-emerald-500/30 transition-all duration-300"
    >
      {/* Spotlight */}
      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(350px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(16, 185, 129, 0.08), transparent 60%)`,
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Icon size={20} />
          </div>
          <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-base font-mono">
            {category.name}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {category.items.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-400 transition-all duration-200 cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SkillsBento() {
  const { lang } = useLang();
  const data = portfolioData.skills[lang];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            {data.title}
          </h2>
          <div className="w-16 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.categories.map((cat) => (
            <SkillCard key={cat.name} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
