import { motion } from 'framer-motion';
import { BookOpen, Code2, Layers } from 'lucide-react';

const FOCUS_CARDS = [
  {
    icon: Layers,
    title: 'Full-Stack Development',
    badgeClass: 'bg-blue-50 border-blue-200 text-blue-600',
    description:
      'Building complete web applications from responsive React interfaces to Node.js and Express.js backend APIs.',
  },
  {
    icon: BookOpen,
    title: 'Academic Foundation',
    badgeClass: 'bg-violet-50 border-violet-200 text-violet-600',
    description:
      'Pursuing Master of Computer Applications (MCA, 2026) following a Bachelor of Computer Applications (BCA) degree.',
  },
  {
    icon: Code2,
    title: 'Problem Solving & Learning',
    badgeClass: 'bg-cyan-50 border-cyan-200 text-cyan-600',
    description:
      'Focused on writing clean, maintainable code, strengthening database design, and adopting reliable engineering practices.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-bg-secondary/50 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
            Introduction
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 surface-card rounded-xl p-7 sm:p-8 space-y-4"
          >
            <p className="text-base text-text leading-relaxed">
              I am Sarath, a Software Developer focused on designing and building practical, maintainable full-stack web applications.
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              With a Bachelor of Computer Applications (BCA) foundation and currently completing my Master of Computer Applications (MCA, 2026), I have built a strong grounding in software engineering principles, object-oriented programming, and relational databases.
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              My primary interest lies in full-stack development — combining clean, accessible React frontends with structured backend services in Java, Node.js, Express.js, and PostgreSQL. I enjoy solving real-world workflow problems and continuously refining my technical craft.
            </p>
          </motion.div>

          {/* Supporting Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {FOCUS_CARDS.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="surface-card rounded-xl p-5 flex items-start space-x-4"
                >
                  <div className={`h-10 w-10 rounded-lg border flex items-center justify-center shrink-0 ${card.badgeClass}`}>
                    <IconComponent size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text mb-1">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
