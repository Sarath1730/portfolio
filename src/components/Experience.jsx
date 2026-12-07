import { motion } from 'framer-motion';
import { Code2, Database, Layers } from 'lucide-react';

const JOURNEY_STEPS = [
  {
    icon: Code2,
    nodeClass: 'bg-blue-600 text-white border-blue-700',
    phase: 'Foundations & Core Programming',
    summary:
      'Built strong programming fundamentals in Java, JavaScript, and SQL during undergraduate computer applications studies (BCA).',
    technologies: ['Java', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    icon: Layers,
    nodeClass: 'bg-violet-600 text-white border-violet-700',
    phase: 'Full-Stack Web Engineering',
    summary:
      'Expanded into component-driven frontend development with React and Tailwind CSS paired with Node.js, Express.js, and PostgreSQL backends.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL'],
  },
  {
    icon: Database,
    nodeClass: 'bg-emerald-600 text-white border-emerald-700',
    phase: 'Applied SaaS & Business Platforms',
    summary:
      'Applied full-stack skills to build Ideal Invoice, ApothecaryGo, and WhatsApp Manager while completing MCA (2026).',
    technologies: ['Git', 'GitHub', 'Docker', 'PostgreSQL'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
            Progression
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            Development Journey
          </h2>
          <p className="text-sm text-text-muted mt-2 max-w-2xl">
            Key technical milestones across academic study and full-stack application development.
          </p>
        </div>

        <div className="relative border-l border-border ml-3 space-y-8">
          {JOURNEY_STEPS.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative pl-8"
              >
                <span
                  className={`absolute -left-[13px] top-1 h-6 w-6 rounded-md border flex items-center justify-center shadow-xs ${step.nodeClass}`}
                  aria-hidden="true"
                >
                  <IconComponent size={13} />
                </span>

                <div className="surface-card rounded-xl p-6">
                  <h3 className="text-base sm:text-lg font-semibold text-text mb-2">
                    {step.phase}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-4">
                    {step.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {step.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-bg-secondary text-text-muted border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
