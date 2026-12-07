import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ExternalLink, FileText, Pill, MessageSquare, ArrowUpRight, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const PROJECTS = [
  {
    id: 'ideal-invoice',
    title: 'Ideal Invoice',
    subtitle: 'Invoice and Billing Management SaaS',
    description:
      'A multi-tenant invoice and billing management application designed for creating itemized invoices, tracking payment statuses, and managing client billing records.',
    features: [
      'Structured invoice creation with tax, line-item, and total calculation',
      'Client directory and invoice status tracking (Draft, Sent, Paid)',
      'Clean dashboard layout built for quick billing workflows',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL'],
    github: null,
    live: null,
    icon: FileText,
    headerBg: 'bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800',
    badgeClass: 'bg-white/15 text-white border-white/25 backdrop-blur-md',
    preview: (
      <div className="w-full max-w-[240px] mx-auto space-y-2 font-mono text-[10px]">
        <div className="flex items-center justify-between px-3 py-2 rounded-md bg-white border border-blue-200 shadow-xs">
          <span className="text-text-muted">INV-2026-01</span>
          <span className="text-emerald-600 font-semibold">Paid</span>
        </div>
        <div className="px-3 py-2 rounded-md bg-white border border-blue-200 shadow-xs space-y-1">
          <div className="flex justify-between text-text-muted">
            <span>Line Items</span>
            <span className="text-text">Itemized</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>Status</span>
            <span className="text-blue-600 font-medium">Synced</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'apothecary-go',
    title: 'ApothecaryGo',
    subtitle: 'Pharmacy Management Platform',
    description:
      'A pharmacy operations platform built to organize medicine inventory, track batch stock levels, and streamline prescription billing and order fulfillment.',
    features: [
      'Medicine inventory catalog with stock and expiry visibility',
      'Structured billing and customer order processing workflow',
      'Relational database schema for stock and transaction integrity',
    ],
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    github: null,
    live: null,
    icon: Pill,
    headerBg: 'bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700',
    badgeClass: 'bg-white/15 text-white border-white/25 backdrop-blur-md',
    preview: (
      <div className="w-full max-w-[240px] mx-auto space-y-2 font-mono text-[10px]">
        <div className="flex items-center justify-between px-3 py-2 rounded-md bg-white border border-emerald-200 shadow-xs">
          <span className="text-text-muted">Inventory</span>
          <span className="text-emerald-600 font-semibold">In Stock</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="px-2.5 py-2 rounded-md bg-white border border-emerald-200 shadow-xs text-text-muted">
            Batch Track
          </div>
          <div className="px-2.5 py-2 rounded-md bg-white border border-emerald-200 shadow-xs text-teal-700 font-medium">
            Rx Billing
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'whatsapp-manager',
    title: 'WhatsApp Manager',
    subtitle: 'Business WhatsApp Management Platform',
    description:
      'A business messaging and order management platform built to automate WhatsApp customer replies, organize incoming inquiries, and track order workflows.',
    features: [
      'Automated customer message handling and structured reply flows',
      'Centralized inquiry and order status management dashboard',
      'PostgreSQL-backed conversation and order state persistence',
    ],
    tags: ['React', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL'],
    github: null,
    live: null,
    icon: MessageSquare,
    headerBg: 'bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700',
    badgeClass: 'bg-white/15 text-white border-white/25 backdrop-blur-md',
    preview: (
      <div className="w-full max-w-[240px] mx-auto space-y-2 text-[10px]">
        <div className="ml-auto w-4/5 px-3 py-1.5 rounded-md bg-violet-600 text-white shadow-xs">
          Order status check
        </div>
        <div className="mr-auto w-4/5 px-3 py-1.5 rounded-md bg-white border border-violet-200 shadow-xs text-text-muted">
          Automated update sent
        </div>
      </div>
    ),
  },
];

const ProjectCard = ({ project, index, onSelect }) => {
  const IconComponent = project.icon;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(37, 99, 235, 0.08), transparent 80%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      className="surface-card rounded-xl overflow-hidden flex flex-col group relative"
    >
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        aria-hidden="true"
      />

      {/* Abstract Visual Preview */}
      <div className={`h-44 ${project.headerBg} border-b border-border p-5 flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between">
          <span className={`inline-flex items-center space-x-1.5 text-[11px] font-semibold border px-2.5 py-1 rounded-md shadow-xs ${project.badgeClass}`}>
            <IconComponent size={13} aria-hidden="true" />
            <span>{project.subtitle}</span>
          </span>
        </div>
        <div className="my-auto pt-2 group-hover:scale-[1.03] transition-transform duration-200">
          {project.preview}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow relative z-10">
        <h3 className="text-lg font-bold text-text mb-2">{project.title}</h3>
        <p className="text-sm text-text-muted leading-relaxed mb-5 flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-bg-secondary text-text-muted border border-border"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
          <div className="flex items-center space-x-4">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-text-muted hover:text-text transition-colors"
              >
                <FaGithub size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Repository link coming soon"
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-text-muted/60 cursor-not-allowed"
              >
                <FaGithub size={14} aria-hidden="true" />
                <span>Coming Soon</span>
              </span>
            )}

            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-text-muted hover:text-secondary transition-colors"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Live</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Live demo coming soon"
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-text-muted/60 cursor-not-allowed"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Coming Soon</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center space-x-1 text-xs font-semibold text-secondary hover:text-text transition-colors cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 bg-bg-secondary/50 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="bg-surface border border-border rounded-xl max-w-lg w-full p-6 sm:p-7 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`-m-6 sm:-m-7 mb-5 p-6 sm:p-7 rounded-t-xl border-b border-border flex items-start justify-between gap-4 ${selectedProject.headerBg} text-white`}>
                <div>
                  <p className="text-xs font-semibold text-white/85 uppercase tracking-wider mb-1">
                    {selectedProject.subtitle}
                  </p>
                  <h3 id="project-modal-title" className="text-xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-1.5 rounded-lg bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors cursor-pointer"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-text-muted leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              <div className="mb-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text mb-2.5">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start space-x-2 text-sm text-text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-bg-secondary text-text border border-border"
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
};

export default Projects;
