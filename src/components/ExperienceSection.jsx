import { useState, useEffect } from "react";
import {
  Briefcase,
  GraduationCap,
  FlaskConical,
  FileText,
  Award,
  ExternalLink,
  X,
  ImageOff,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useLang } from "../context/LanguageContext";

const typeConfig = {
  work: { icon: Briefcase, color: "emerald" },
  research: { icon: FlaskConical, color: "blue" },
  education: { icon: GraduationCap, color: "purple" },
};

function getImagesList(doc) {
  if (!doc) return [];
  if (Array.isArray(doc.images)) return doc.images.filter(Boolean);
  return doc.image ? [doc.image] : [];
}

function hasDocContent(doc) {
  if (!doc) return false;
  return getImagesList(doc).length > 0 || Boolean(doc.externalUrl);
}

function DocumentationModal({ doc, onClose, lang }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const images = getImagesList(doc);
  const currentImage = images[activeIndex] || null;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    setActiveIndex(0);
    setImgError(false);
  }, [doc]);

  useEffect(() => {
    setImgError(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!doc) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (hasMultiple && e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (hasMultiple && e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [doc, onClose, hasMultiple, images.length]);

  if (!doc) return null;

  const fallbackText =
    lang === "id"
      ? "Gambar dokumentasi belum tersedia"
      : "Documentation image not available yet";

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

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
        className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl border bg-white/90 dark:bg-zinc-900/90 border-zinc-200/80 dark:border-white/10 backdrop-blur-xl shadow-2xl animate-fade-in-up"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 pb-4 border-b border-zinc-200/50 dark:border-white/5 bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md rounded-t-2xl">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
              {doc.title}
            </h3>
            {hasMultiple && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                {activeIndex + 1} / {images.length}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 transition-colors flex-shrink-0 cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {currentImage && (
            <div className="relative overflow-hidden rounded-xl border border-zinc-200/80 dark:border-white/10 bg-zinc-100 dark:bg-zinc-800/60">
              {!imgError ? (
                <img
                  src={currentImage}
                  alt={`${doc.title} (${activeIndex + 1})`}
                  onError={() => setImgError(true)}
                  className="w-full max-h-[48vh] object-contain mx-auto"
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center text-zinc-400 dark:text-zinc-500">
                  <ImageOff size={32} className="mb-2 opacity-70" />
                  <p className="text-xs font-medium">{fallbackText}</p>
                  <p className="text-[11px] font-mono mt-1 opacity-75">
                    {currentImage}
                  </p>
                </div>
              )}

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm transition-colors cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm transition-colors cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
          )}

          {hasMultiple && (
            <div className="flex items-center justify-center gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeIndex
                      ? "w-6 bg-emerald-500"
                      : "w-1.5 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-600"
                  }`}
                  aria-label={`Image ${idx + 1}`}
                />
              ))}
            </div>
          )}

          {doc.caption && (
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {doc.caption}
            </p>
          )}

          {doc.externalUrl && (
            <div className="pt-2 border-t border-zinc-200/50 dark:border-white/5">
              <a
                href={doc.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-emerald-500/25"
              >
                <ExternalLink size={15} />
                {doc.externalLabel ||
                  (lang === "id" ? "Buka Tautan" : "Open Link")}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const { lang } = useLang();
  const [selectedDoc, setSelectedDoc] = useState(null);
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
              const docs = (
                item.documentations
                  ? item.documentations
                  : item.documentation
                  ? [item.documentation]
                  : []
              ).filter(hasDocContent);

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

                      {docs.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-zinc-200/50 dark:border-white/5 flex flex-wrap gap-2.5">
                          {docs.map((doc, docIdx) => {
                            const BtnIcon =
                              doc.type === "certificate" ? Award : FileText;
                            return (
                              <button
                                key={docIdx}
                                type="button"
                                onClick={() => setSelectedDoc(doc)}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all duration-200 cursor-pointer"
                              >
                                <BtnIcon size={14} />
                                {doc.buttonLabel}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <DocumentationModal
        doc={selectedDoc}
        onClose={() => setSelectedDoc(null)}
        lang={lang}
      />
    </section>
  );
}
