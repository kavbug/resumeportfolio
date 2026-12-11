import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#040712]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-violet-500 via-blue-500 to-cyan-400" />
              <span>{PERSONAL_INFO.brand}</span>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Designed &amp; Built with passion by Kaveri.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kaveri B GitHub"
              className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-cyan-300 hover:-translate-y-0.5"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kaveri B LinkedIn"
              className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 hover:-translate-y-0.5"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-violet-600 dark:hover:text-cyan-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800/70 text-center text-xs text-slate-500 dark:text-slate-400">
          &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
