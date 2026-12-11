import { motion } from 'framer-motion';
import { Award, BadgeCheck, Mic, Trophy, Users } from 'lucide-react';
import { CERTIFICATIONS, LEADERSHIP } from '../data/resumeData';
import SectionHeader from './SectionHeader';

const LEADERSHIP_ICONS = {
  Trophy,
  Theater: Mic,
  Users,
};

export default function CertificationsAndLeadership() {
  return (
    <section id="certifications" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Certifications */}
        <div>
          <SectionHeader
            eyebrow="Credentials"
            title="Certifications"
            subtitle="Verified coursework and developer certifications spanning web engineering, APIs, Python, and Large Language Models."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 shadow-lg shadow-slate-950/5 dark:shadow-black/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 border border-violet-500/25 text-violet-600 dark:text-cyan-300">
                      <BadgeCheck className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300">
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">
                  <Award className="w-4 h-4 text-violet-500 dark:text-cyan-400 shrink-0" />
                  <span>{cert.issuer}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Leadership & Activities */}
        <div id="leadership">
          <SectionHeader
            eyebrow="Beyond Code"
            title="Leadership & Activities"
            subtitle="Teamwork, communication, and coordination developed through athletics, theatre, and academic project leadership."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((item, idx) => {
              const Icon = LEADERSHIP_ICONS[item.icon] || Users;
              return (
                <motion.article
                  key={item.role}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-card rounded-2xl p-6 hover:-translate-y-1 shadow-lg shadow-slate-950/5 dark:shadow-black/25"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md shadow-blue-500/20 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
