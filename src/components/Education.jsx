import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const EDUCATION_ITEMS = [
  {
    degree: 'Master of Computer Applications (MCA)',
    specialization: 'Computer Applications',
    year: 'Passing Year: 2026',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    iconClass: 'bg-blue-600 text-white',
    details:
      'Focused on software engineering, database management systems, web technologies, and full-stack application architecture.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    specialization: 'Computer Applications',
    year: 'Completed',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
    iconClass: 'bg-violet-600 text-white',
    details:
      'Built core foundations in programming, data structures, relational databases, and web development fundamentals.',
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-bg-secondary/50 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
            Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            Education
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_ITEMS.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="surface-card rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 shadow-xs ${item.iconClass}`}>
                    <GraduationCap size={20} aria-hidden="true" />
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${item.badgeClass}`}>
                    {item.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text mb-1">{item.degree}</h3>
                <p className="text-xs font-medium text-text-muted mb-3">
                  Specialization: {item.specialization}
                </p>
                <p className="text-sm text-text-muted leading-relaxed">{item.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
