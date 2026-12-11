import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react';
import { HERO_CONTENT, HERO_ROLES, PERSONAL_INFO } from '../data/resumeData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

/**
 * Smooth typing hook cycling cleanly through target roles.
 */
function useTypewriter(words, typingSpeed = 65, deletingSpeed = 38, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 120);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
          );
        },
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

export default function Hero() {
  const typedRole = useTypewriter(HERO_ROLES);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex items-center py-16 sm:py-24 overflow-hidden"
    >
      {/* Abstract ambient gradient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[28rem] h-[28rem] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-cyan-500/15 blur-[110px]" />
        <div className="absolute inset-0 subtle-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-cyan-300 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-violet-500 dark:text-cyan-400 shrink-0" />
              <span>B.Tech CSBS · {PERSONAL_INFO.college}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              {HERO_CONTENT.heading.split('Kaveri B')[0]}
              <span className="gradient-text">Kaveri B</span>
            </h1>

            {/* Animated Role Line */}
            <div
              className="mt-4 min-h-[2.25rem] flex items-center text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200"
              aria-live="polite"
            >
              <span className="font-mono text-sm sm:text-base text-violet-600 dark:text-cyan-400 mr-2.5">
                &gt;_
              </span>
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block w-0.5 h-6 ml-1 bg-cyan-400 animate-pulse"
              />
            </div>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {HERO_CONTENT.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 shadow-lg shadow-blue-600/20 hover:shadow-violet-500/30 hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 hover:border-violet-500/50 hover:-translate-y-0.5 transition-all backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Mail className="w-4 h-4 text-violet-500 dark:text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons & Location */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 w-full max-w-lg flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kaveri B GitHub Profile"
                  className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-cyan-300 hover:-translate-y-0.5"
                >
                  <GitHubIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kaveri B LinkedIn Profile"
                  className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 hover:-translate-y-0.5"
                >
                  <LinkedInIcon className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Email Kaveri B"
                  className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 hover:-translate-y-0.5"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>

              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Graceful Profile Visual & Subtle Floating Tech Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Subtle floating tech tags */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-4 -left-4 z-20 px-3 py-1.5 rounded-xl glass-card shadow-lg text-xs font-mono font-medium text-violet-700 dark:text-violet-300"
              >
                {HERO_CONTENT.floatingTags[0]}
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="hidden sm:flex absolute top-14 -right-5 z-20 px-3 py-1.5 rounded-xl glass-card shadow-lg text-xs font-mono font-medium text-cyan-700 dark:text-cyan-300"
              >
                {HERO_CONTENT.floatingTags[2]}
              </motion.div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="hidden sm:flex absolute -bottom-4 right-4 z-20 px-3 py-1.5 rounded-xl glass-card shadow-lg text-xs font-mono font-medium text-blue-700 dark:text-blue-300"
              >
                {HERO_CONTENT.floatingTags[1]}
              </motion.div>

              {/* Profile Card */}
              <div className="relative p-1 rounded-3xl bg-gradient-to-br from-violet-500/45 via-blue-500/35 to-cyan-400/45 shadow-2xl shadow-violet-950/30">
                <div className="rounded-[22px] bg-white/90 dark:bg-[#090E23]/95 backdrop-blur-xl p-7 sm:p-8 flex flex-col items-center text-center">
                  {/* Graceful Profile Emblem / Monogram Placeholder */}
                  <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-tr from-violet-500 via-blue-500 to-cyan-400 shadow-lg shadow-blue-500/20">
                    <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(139,92,246,0.32),transparent_60%),radial-gradient(circle_at_75%_75%,rgba(6,182,212,0.28),transparent_60%)]"
                      />
                      <span className="relative font-display text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text">
                        {PERSONAL_INFO.initials}
                      </span>
                      <span className="relative mt-1 text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400">
                        AI · Full-Stack
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {PERSONAL_INFO.role}
                  </p>

                  <div className="mt-5 w-full grid grid-cols-2 gap-3 pt-5 border-t border-slate-200 dark:border-slate-800/80">
                    <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/70 px-3 py-2.5 border border-slate-200/70 dark:border-slate-800">
                      <div className="text-xs text-slate-500 dark:text-slate-400">CGPA</div>
                      <div className="mt-0.5 text-lg font-bold gradient-text">
                        {PERSONAL_INFO.cgpa}
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/70 px-3 py-2.5 border border-slate-200/70 dark:border-slate-800">
                      <div className="text-xs text-slate-500 dark:text-slate-400">Graduation</div>
                      <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white flex items-center justify-center gap-1">
                        <GraduationCap className="w-4 h-4 text-cyan-400" />
                        <span>{PERSONAL_INFO.graduationYear}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
