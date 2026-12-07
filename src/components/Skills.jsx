import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaJava, FaJs, FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt, FaGithub, FaDocker } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiExpress, SiPostgresql } from 'react-icons/si';
import { Database } from 'lucide-react';

const SKILL_GROUPS = [
  {
    id: 'programming',
    category: 'Programming',
    accent: 'border-t-blue-500',
    pill: 'bg-blue-50 text-blue-700 border-blue-200',
    items: [
      { name: 'Java', icon: <FaJava className="text-orange-500" /> },
      { name: 'JavaScript', icon: <FaJs className="text-amber-500" /> },
      { name: 'TypeScript', icon: <SiTypescript className="text-blue-600" /> },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    accent: 'border-t-cyan-500',
    pill: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    items: [
      { name: 'React', icon: <FaReact className="text-sky-500" /> },
      { name: 'HTML', icon: <FaHtml5 className="text-orange-500" /> },
      { name: 'CSS', icon: <FaCss3Alt className="text-blue-500" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-teal-500" /> },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    accent: 'border-t-violet-500',
    pill: 'bg-violet-50 text-violet-700 border-violet-200',
    items: [
      { name: 'Node.js', icon: <FaNodeJs className="text-emerald-600" /> },
      { name: 'Express.js', icon: <SiExpress className="text-slate-700" /> },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    accent: 'border-t-emerald-500',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    items: [
      { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600" /> },
      { name: 'SQL', icon: <Database size={16} className="text-emerald-600" /> },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    accent: 'border-t-amber-500',
    pill: 'bg-amber-50 text-amber-700 border-amber-200',
    items: [
      { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
      { name: 'GitHub', icon: <FaGithub className="text-slate-800" /> },
      { name: 'Docker', icon: <FaDocker className="text-sky-500" /> },
    ],
  },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'programming', label: 'Programming' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeFilter);

  return (
    <section id="skills" className="py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'bg-surface text-text-muted border border-border hover:text-text hover:border-primary/40'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skillFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg btn-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className={`grid gap-6 ${
            visibleGroups.length === 1
              ? 'grid-cols-1 max-w-md'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                layout
                key={group.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className={`surface-card rounded-xl p-6 border-t-4 ${group.accent}`}
              >
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-border">
                  <h3 className="text-base font-semibold text-text">{group.category}</h3>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${group.pill}`}>
                    {group.items.length}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {group.items.map((skill, skillIdx) => (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: skillIdx * 0.04 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center space-x-3 px-3 py-2.5 rounded-lg bg-bg-secondary border border-border/80"
                    >
                      <span className="text-base flex items-center justify-center w-5" aria-hidden="true">
                        {skill.icon}
                      </span>
                      <span className="text-sm font-medium text-text">{skill.name}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
