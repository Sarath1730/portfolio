import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Download, ArrowRight, Code2, Server, Database, GitBranch } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const RESUME_URL = import.meta.env.VITE_RESUME_URL?.trim() || '';

const FOCUS_PHRASES = [
  'Full-Stack Web Apps',
  'Clean React Interfaces',
  'Scalable Backend APIs',
  'Relational Data Systems',
];

const ARCHITECTURE_LAYERS = [
  {
    id: 'client',
    title: 'Client Layer',
    stack: 'React, TypeScript, Tailwind CSS',
    detail: 'Component-driven interfaces with responsive layouts, accessible navigation, and clean state flow.',
    icon: Code2,
    boxClass: 'bg-blue-50/80 border-blue-200/90',
    iconClass: 'bg-blue-600 text-white',
    dotClass: 'bg-blue-600',
  },
  {
    id: 'app',
    title: 'Application Layer',
    stack: 'Java, Node.js, Express.js',
    detail: 'Structured REST APIs, validation, business logic, and reliable service integrations.',
    icon: Server,
    boxClass: 'bg-violet-50/80 border-violet-200/90',
    iconClass: 'bg-violet-600 text-white',
    dotClass: 'bg-violet-600',
  },
  {
    id: 'data',
    title: 'Data Layer',
    stack: 'PostgreSQL, SQL',
    detail: 'Normalized relational schemas, query design, and consistent transaction handling.',
    icon: Database,
    boxClass: 'bg-emerald-50/80 border-emerald-200/90',
    iconClass: 'bg-emerald-600 text-white',
    dotClass: 'bg-emerald-600',
  },
  {
    id: 'tooling',
    title: 'Workflow & Tooling',
    stack: 'Git, GitHub, Docker',
    detail: 'Version control workflows, containerized environments, and reproducible builds.',
    icon: GitBranch,
    boxClass: 'bg-cyan-50/80 border-cyan-200/90',
    iconClass: 'bg-cyan-600 text-white',
    dotClass: 'bg-cyan-600',
  },
];

const Hero = ({ resumeNotice, onResumeUnavailable }) => {
  const [selectedLayer, setSelectedLayer] = useState(ARCHITECTURE_LAYERS[0]);
  const [phraseIndex, setPhraseIndex] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightBg = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(37, 99, 235, 0.08), transparent 80%)`;

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % FOCUS_PHRASES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="home"
      className="pt-28 pb-16 lg:pt-32 lg:pb-20 relative overflow-hidden bg-transparent"
    >
      <div
        className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-45 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_35%,#000_30%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-5"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700 tracking-wide">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>Hello, I&apos;m Sarath.</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-gradient">
              Software Developer.
            </h1>

            <div className="text-lg sm:text-xl text-text font-medium max-w-xl leading-snug">
              Building{' '}
              <span className="inline-block relative h-[1.4em] align-bottom overflow-hidden text-primary font-semibold">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={FOCUS_PHRASES[phraseIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="inline-block"
                  >
                    {FOCUS_PHRASES[phraseIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              with clean frontend architecture and reliable backend services.
            </div>

            <p className="text-sm sm:text-base text-text-muted max-w-xl leading-relaxed">
              MCA candidate (2026) with a BCA foundation, focused on modern web development using React, Java, TypeScript, Node.js, and PostgreSQL.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="justify-center px-6 py-3 rounded-lg btn-primary text-sm font-semibold flex items-center space-x-2"
              >
                <span>View My Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </motion.a>

              {RESUME_URL ? (
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={RESUME_URL}
                  download
                  className="justify-center px-6 py-3 rounded-lg bg-surface text-text font-semibold text-sm flex items-center space-x-2 border border-border hover:border-primary/60 hover:bg-bg-secondary transition-colors shadow-xs"
                >
                  <span>Download Resume</span>
                  <Download size={16} aria-hidden="true" />
                </motion.a>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={onResumeUnavailable}
                  className="justify-center px-6 py-3 rounded-lg bg-surface text-text font-semibold text-sm flex items-center space-x-2 border border-border hover:border-primary/60 hover:bg-bg-secondary transition-colors shadow-xs cursor-pointer"
                >
                  <span>Download Resume</span>
                  <Download size={16} aria-hidden="true" />
                </motion.button>
              )}
            </div>

            {!RESUME_URL && resumeNotice && (
              <p role="status" className="text-xs text-text-muted bg-surface border border-border px-3 py-2 rounded-md">
                Resume PDF is not uploaded yet. Configure <code className="text-primary font-semibold">VITE_RESUME_URL</code> to enable downloads.
              </p>
            )}

            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://github.com/Sarath1730"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-surface border border-border text-xs font-medium text-text-muted hover:text-text hover:border-primary/50 transition-colors shadow-xs"
              >
                <FaGithub size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/sarath1730"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-surface border border-border text-xs font-medium text-text-muted hover:text-text hover:border-primary/50 transition-colors shadow-xs"
              >
                <FaLinkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Bright Colorful Interactive Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div
              onMouseMove={handleCardMouseMove}
              className="group relative bg-gradient-to-br from-white via-blue-50/60 to-violet-50/70 border border-blue-200/80 rounded-2xl p-6 shadow-[0_20px_50px_rgba(37,99,235,0.12)] overflow-hidden text-text"
            >
              <motion.div
                style={{ background: spotlightBg }}
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-blue-100">
                  <span className="text-xs font-mono text-text-muted">architecture.overview</span>
                  <div className="flex space-x-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                </div>

                <div className="space-y-2.5" role="tablist" aria-label="Architecture layers">
                  {ARCHITECTURE_LAYERS.map((layer) => {
                    const IconComponent = layer.icon;
                    const isActive = selectedLayer.id === layer.id;
                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setSelectedLayer(layer)}
                        className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-colors cursor-pointer ${
                          isActive
                            ? `${layer.boxClass} shadow-xs`
                            : 'bg-white/80 border-slate-200/80 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`h-9 w-9 rounded-lg flex items-center justify-center shadow-xs ${layer.iconClass}`}>
                            <IconComponent size={17} aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-text">{layer.title}</p>
                            <p className="text-xs text-text-muted">{layer.stack}</p>
                          </div>
                        </div>
                        <span
                          className={`h-2 w-2 rounded-full transition-opacity ${layer.dotClass} ${
                            isActive ? 'opacity-100' : 'opacity-30'
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-4 pt-3.5 border-t border-blue-100 min-h-[3.5rem]">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={selectedLayer.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="text-xs text-text-muted leading-relaxed"
                    >
                      <span className="font-semibold text-primary">{selectedLayer.title}: </span>
                      {selectedLayer.detail}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
