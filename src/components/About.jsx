import { motion } from 'framer-motion';
import { Building2, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/resumeData';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Introduction" title={ABOUT_CONTENT.heading} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/5 dark:shadow-black/30"
          >
            <div className="space-y-4 text-slate-700 dark:text-slate-300 text-base leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                <GraduationCap className="w-4 h-4 text-violet-500 dark:text-cyan-400 shrink-0" />
                <span>{PERSONAL_INFO.college}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-blue-500 dark:text-cyan-400 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 sm:col-span-2">
                <Building2 className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>{PERSONAL_INFO.role}</span>
              </div>
            </div>
          </motion.div>

          {/* Statistics Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_CONTENT.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 shadow-lg shadow-slate-950/5 dark:shadow-black/25"
              >
                <div>
                  <div
                    className={`font-display font-extrabold tracking-tight gradient-text ${
                      stat.value.length > 6 ? 'text-xl sm:text-2xl leading-snug' : 'text-3xl sm:text-4xl'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {stat.label}
                  </div>
                </div>
                <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {stat.sublabel}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
