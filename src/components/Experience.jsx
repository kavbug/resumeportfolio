import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/resumeData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="Hands-on industry internship experience building responsive frontends, backend integrations, and reliable web applications."
        />

        <div className="relative pl-6 sm:pl-10 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={`${item.company}-${idx}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="relative glass-card rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/5 dark:shadow-black/30"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full bg-gradient-to-tr from-violet-500 via-blue-500 to-cyan-400 ring-4 ring-white dark:ring-[#050816]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-slate-200/70 dark:border-slate-800/80">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-cyan-400 mb-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Internship</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {item.position}
                  </h3>
                  <p className="text-base font-semibold gradient-text mt-0.5">
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                    <Calendar className="w-4 h-4 text-violet-500 dark:text-cyan-400" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-500 dark:text-cyan-400" />
                    {item.location}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {item.responsibilities.map((resp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
