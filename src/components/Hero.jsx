import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-[100dvh] flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col space-y-6"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-surface border border-white/10 w-max">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-sm text-text-muted font-medium">Available for work</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-outfit tracking-tight leading-tight pt-8 lg:pt-0">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Sarath</span>
              <br /> Full Stack Developer
            </h1>

            <p className="text-lg text-text-muted max-w-xl leading-relaxed">
              An MCA graduate with a passion for building clean, responsive, and dynamic web applications. Quick learner and problem solver ready to bring ideas to life.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 pt-4">
              <a href="#projects" className="w-full sm:w-auto justify-center px-8 py-4 rounded-xl bg-primary text-white font-semibold flex items-center space-x-2 hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                <span>View My Work</span>
                <ArrowRight size={18} />
              </a>
              <a href="/resume.pdf" download className="w-full sm:w-auto justify-center px-8 py-4 rounded-xl glass-panel text-white font-semibold flex items-center space-x-2 hover:bg-white/10 transition-all hover:scale-105 active:scale-95 border border-white/10">
                <span>Download Resume</span>
                <Download size={18} />
              </a>
            </div>

            <div className="flex items-center gap-5 pt-8 mt-4 border-t border-white/10">
              <span className="text-text-muted text-sm font-medium">Connect with me:</span>
              <div className="flex space-x-4">
                <a href="https://github.com/Sarath" target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg">
                  <FaGithub size={22} />
                </a>
                <a href="https://linkedin.com/in/Sarath" target="_blank" rel="noreferrer" className="text-text-muted hover:text-[#0A66C2] transition-colors p-2 hover:bg-[#0A66C2]/10 rounded-lg">
                  <FaLinkedin size={22} />
                </a>
                <a href="mailto:sarath@example.com" className="text-text-muted hover:text-red-400 transition-colors p-2 hover:bg-red-400/10 rounded-lg">
                  <Mail size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right side graphic / image placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center relative mt-12 lg:mt-0"
          >
            <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-primary/30 to-emerald-500/30 p-2 relative animate-[spin_10s_linear_infinite]">
              <div className="w-full h-full rounded-full bg-bg border border-white/10 overflow-hidden flex items-center justify-center animate-[spin_10s_linear_infinite_reverse]">
                <span className="text-6xl md:text-8xl">🚀</span>
              </div>
            </div>

            <div className="absolute top-0 right-0 sm:top-10 sm:right-10 glass-panel p-3 sm:p-4 rounded-2xl animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                </div>
                <div>
                  <p className="text-xs text-text-muted">Currently learning</p>
                  <p className="text-sm font-bold text-white">Next.js</p>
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
