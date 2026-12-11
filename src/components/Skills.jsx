import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Globe, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Code2,
  Globe,
  BrainCircuit,
  Database,
  Server,
  Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical Skills"
          subtitle="Core languages, frameworks, AI/ML tooling, databases, and backend technologies I build with."
        />

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-violet-500/20'
                : 'glass-card text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-violet-500/20'
                  : 'glass-card text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Categorized Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group glass-card rounded-2xl p-6 relative overflow-hidden hover:-translate-y-1 shadow-lg shadow-slate-950/5 dark:shadow-black/25 flex flex-col justify-between"
              >
                {/* Top subtle gradient bar */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.accent} opacity-75 group-hover:opacity-100 transition-opacity`}
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2.5 rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-md`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400">
                      {category.skills.length}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Interactive Skill Badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-900/75 text-slate-800 dark:text-slate-200 group-hover:border-violet-500/35 hover:border-cyan-400/60 hover:text-violet-600 dark:hover:text-cyan-300 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subtle animated accent line (no fake percentages) */}
                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
                  <div className="h-1 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.1 + idx * 0.05 }}
                      style={{ originX: 0 }}
                      className={`h-full w-full bg-gradient-to-r ${category.accent}`}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
