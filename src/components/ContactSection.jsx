import { useState } from "react";
import { Mail, Check, Heart, Phone } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
  WhatsappIcon,
} from "./SocialIcons";
import { portfolioData } from "../data/portfolioData";
import { useLang } from "../context/LanguageContext";

const socialIconMap = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Twitter: TwitterIcon,
  Instagram: InstagramIcon,
  Whatsapp: WhatsappIcon,
  Phone: Phone,
};

export default function ContactSection() {
  const { lang } = useLang();
  const data = portfolioData.contact[lang];
  const footer = portfolioData.footer[lang];
  const social = portfolioData.contact.social;

  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setToast(data.copySuccess);
      setTimeout(() => {
        setCopied(false);
        setToast(null);
      }, 2500);
    } catch {
      /* noop */
    }
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
          {data.title}
        </h2>
        <div className="w-16 h-1 bg-emerald-500 mx-auto rounded-full mb-4" />
        <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-xl mx-auto mb-8">
          {data.subtitle}
        </p>

        {/* Minimalist Contact & Social Icon Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Email Copy Button */}
          <button
            onClick={copyEmail}
            title={data.email}
            className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border bg-white/70 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-white/10 backdrop-blur-md text-zinc-700 dark:text-zinc-300 hover:border-emerald-400/60 dark:hover:border-emerald-500/40 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 hover:-translate-y-0.5 text-sm font-medium"
          >
            {copied ? (
              <Check size={18} className="text-emerald-500" />
            ) : (
              <Mail size={18} />
            )}
            <span>{copied ? data.copySuccess : "Email"}</span>
          </button>

          {/* Social Links */}
          {social.map((s) => {
            const Icon = socialIconMap[s.icon] || GithubIcon;
            return (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                title={s.platform}
                className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border bg-white/70 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-white/10 backdrop-blur-md text-zinc-700 dark:text-zinc-300 hover:border-emerald-400/60 dark:hover:border-emerald-500/40 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 hover:-translate-y-0.5 text-sm font-medium"
              >
                <Icon size={18} />
                <span>{s.platform}</span>
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-zinc-200/50 dark:border-white/5 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-500 flex items-center justify-center gap-1.5">
            {footer.copyright}
            <Heart size={14} className="text-emerald-500 fill-emerald-500" />
            {footer.builtWith}
          </p>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl bg-emerald-500 text-white text-sm font-semibold shadow-xl shadow-emerald-500/30 animate-slide-in">
            ✓ {toast}
          </div>
        )}
      </div>
    </section>
  );
}
