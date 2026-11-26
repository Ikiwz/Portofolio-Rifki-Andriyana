import { Briefcase, GraduationCap, FlaskConical } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useLang } from "../context/LanguageContext";

const typeConfig = {
  work: { icon: Briefcase, color: "emerald" },
  research: { icon: FlaskConical, color: "blue" },
  education: { icon: GraduationCap, color: "purple" },
};

export default function ExperienceSection() {
  const { lang } = useLang();
  const data = portfolioData.experience[lang];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            {data.title}
          </h2>
          <div className="w-16 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" />

          <div className="space-y-10">
            {data.items.map((item, index) => {
              const config = typeConfig[item.type] || typeConfig.work;
              const Icon = config.icon;

              return (
                <div key={index} className="relative flex gap-5 md:gap-7">
                  {/* Timeline dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center border transition-colors ${
                        config.color === "emerald"
                          ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                          : config.color === "blue"
                          ? "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400"
                          : "bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/30 text-purple-600 dark:text-purple-400"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="rounded-2xl border bg-white/70 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-white/10 backdrop-blur-md p-5 md:p-6 hover:border-emerald-300/50 dark:hover:border-emerald-500/30 transition-all duration-300">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                        <h3 className="text-base md:text-lg font-bold text-zinc-900 dark:text-zinc-100">
                          {item.role}
                        </h3>
                        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500 whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-2">
                        {item.company}
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                        {item.description}
                      </p>
                      <ul className="space-y-1.5">
                        {item.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
