import { FaJava, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaDocker } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiExpress, SiPostgresql } from 'react-icons/si';

const TECH_ITEMS = [
  { name: 'Java', icon: <FaJava className="text-orange-500" /> },
  { name: 'TypeScript', icon: <SiTypescript className="text-blue-600" /> },
  { name: 'JavaScript', icon: <FaJs className="text-amber-500" /> },
  { name: 'React', icon: <FaReact className="text-sky-500" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-teal-500" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-emerald-600" /> },
  { name: 'Express.js', icon: <SiExpress className="text-slate-700" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600" /> },
  { name: 'Docker', icon: <FaDocker className="text-sky-500" /> },
  { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
  { name: 'GitHub', icon: <FaGithub className="text-slate-800" /> },
];

const TechMarquee = () => {
  return (
    <div
      className="py-4 bg-white border-y border-border overflow-hidden relative select-none"
      aria-label="Technology stack ticker"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" aria-hidden="true" />

      <div className="animate-marquee">
        {[...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex items-center space-x-2.5 mx-6 px-3.5 py-1.5 rounded-full bg-bg-secondary border border-border/80 text-xs font-semibold text-text shrink-0"
          >
            <span className="text-base" aria-hidden="true">{item.icon}</span>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
