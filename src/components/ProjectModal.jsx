import { X, ExternalLink, Play, BookOpen, Database } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { useLang } from "../context/LanguageContext";

export default function ProjectModal({ project, onClose }) {
  const { lang } = useLang();

  if (!project) return null;

  const labels = {
    id: {
      background: "Latar Belakang Masalah",
      solution: "Solusi & Arsitektur Teknis",
      role: "Peran & Kontribusi",
      results: "Hasil Terukur",
      liveDemo: "Live Demo",
      videoDemo: "Video Demo",
      journal: "Baca Jurnal",
      dataset: "Lihat Dataset",
      sourceCode: "Source Code",
      techStack: "Tech Stack",
    },
    en: {
      background: "Problem Background",
      solution: "Solution & Technical Architecture",
      role: "Role & Contribution",
      results: "Measurable Results",
      liveDemo: "Live Demo",
      videoDemo: "Video Demo",
      journal: "Read Journal",
      dataset: "View Dataset",
      sourceCode: "Source Code",
      techStack: "Tech Stack",
    },
  };

  const l = labels[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border bg-white/90 dark:bg-zinc-900/90 border-zinc-200/80 dark:border-white/10 backdrop-blur-xl shadow-2xl animate-fade-in-up"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between p-6 pb-4 border-b border-zinc-200/50 dark:border-white/5 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-t-2xl">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {project.title}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {project.shortDesc}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 transition-colors flex-shrink-0 ml-4"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Thumbnail Preview */}
          {project.thumbnail && (
            <div className="overflow-hidden rounded-xl border border-zinc-200/80 dark:border-white/10 bg-zinc-100/80 dark:bg-zinc-950/60 flex items-center justify-center">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full max-h-[420px] object-contain mx-auto"
              />
            </div>
          )}

          {/* Impact & Tech Stack */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm font-semibold font-mono">
              {project.impactMetric}
            </span>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-xs font-mono text-zinc-500 dark:text-zinc-500 uppercase tracking-wider mb-2">
              {l.techStack}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Case Study Sections */}
          <div className="space-y-5">
            <CaseSection title={l.background} content={project.caseStudy.background} />
            <CaseSection title={l.solution} content={project.caseStudy.solution} />
            <CaseSection title={l.role} content={project.caseStudy.role} />

            {/* Results */}
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                {l.results}
              </h3>
              <ul className="space-y-2">
                {project.caseStudy.results.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-200/50 dark:border-white/5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-emerald-500/25"
              >
                <ExternalLink size={15} />
                {l.liveDemo}
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 font-semibold text-sm transition-all duration-200"
              >
                <Play size={15} />
                {l.videoDemo}
              </a>
            )}
            {project.journalUrl && (
              <a
                href={project.journalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 font-semibold text-sm transition-all duration-200"
              >
                <BookOpen size={15} />
                {l.journal}
              </a>
            )}
            {project.datasetUrl && (
              <a
                href={project.datasetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 font-semibold text-sm transition-all duration-200"
              >
                <Database size={15} />
                {l.dataset}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-emerald-400 dark:hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold text-sm transition-all duration-200"
              >
                <GithubIcon size={15} />
                {l.sourceCode}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseSection({ title, content }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
        {title}
      </h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{content}</p>
    </div>
  );
}
