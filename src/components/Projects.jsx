import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, Eye, Layers, X } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/resumeData';
import SectionHeader from './SectionHeader';
import { GitHubIcon } from './SocialIcons';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio"
          title="Featured Projects"
          subtitle="Applied AI/ML systems, full-stack web platforms, and LLM-powered tools built across hackathons, team collaborations, and independent work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group glass-card rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden hover:-translate-y-1.5 shadow-xl shadow-slate-950/5 dark:shadow-black/30"
            >
              {/* Ambient gradient wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-gradient-to-br ${project.accent} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              <div className="relative">
                {/* Category Pill */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                    <Layers className="w-3.5 h-3.5" />
                    {project.category}
                  </span>
                  <Cpu className="w-4 h-4 text-slate-400 group-hover:text-violet-400 transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug group-hover:text-violet-600 dark:group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Highlights */}
                <ul className="mt-4 space-y-2">
                  {project.highlights.slice(0, 3).map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-violet-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800/70">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 5 && (
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      +{project.tags.length - 5}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700/90 bg-slate-100/70 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-cyan-300 transition-all cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Project Breakdown</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Authentic GitHub Profile Link */}
        <div className="mt-10 flex justify-center">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl glass-card text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-violet-600 dark:hover:text-cyan-300 hover:-translate-y-0.5"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>Explore GitHub Profile (@kavbug)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0B1126] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                    {activeProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-3 text-2xl font-bold text-slate-900 dark:text-white"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeProject.description}
              </p>

              {/* Key Metrics */}
              {activeProject.metrics && (
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {activeProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl p-3 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70"
                    >
                      <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {metric.label}
                      </div>
                      <div className="mt-1 text-sm font-bold text-slate-900 dark:text-cyan-300">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* All Highlights */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {activeProject.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-violet-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* All Tags */}
              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
