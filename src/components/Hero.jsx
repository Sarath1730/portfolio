import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-[100dvh] flex items-center justify-center pt-20 relative overflow-hidden bg-transparent">
      {/* Background glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-sm text-text font-medium backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span>Available for new opportunities</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[1.1] text-white">
              <span className="text-gradient">Creative Developer</span> <br className="hidden md:block" />
              <span className="text-white">Building Digital.</span>
            </h1>

            <p className="text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed">
              Hi, I'm Sarath. I craft clean, responsive, and performance-focused web applications with an obsessive attention to detail and modern vibrant design.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 pt-4 w-full">
              <a href="#projects" className="w-full sm:w-auto justify-center px-8 py-3.5 rounded-full bg-gradient-btn text-white font-medium flex items-center space-x-2 transition-all">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </a>
              <a href="/resume.pdf" download className="w-full sm:w-auto justify-center px-8 py-3.5 rounded-full bg-surface/50 text-white font-medium flex items-center space-x-2 border border-primary/30 hover:border-primary hover:bg-primary/10 transition-colors backdrop-blur-md">
                <span>Resume</span>
                <Download size={18} />
              </a>
            </div>

            <div className="flex flex-col items-center gap-4 pt-12 mt-8 md:mt-12">
              <span className="text-text-muted text-sm tracking-widest uppercase">Connect</span>
              <div className="flex space-x-6">
                <a href="https://github.com/Sarath1730" target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary transition-colors">
                  <FaGithub size={28} />
                </a>
                <a href="https://linkedin.com/in/sarath1730" target="_blank" rel="noreferrer" className="text-text-muted hover:text-secondary transition-colors">
                  <FaLinkedin size={28} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
