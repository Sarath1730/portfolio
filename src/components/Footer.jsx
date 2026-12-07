import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-12 bg-gradient-to-r from-blue-50/90 via-violet-50/60 to-cyan-50/90 text-text-muted border-t border-blue-200/70 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-blue-200/70">
          <div>
            <a href="#home" className="text-lg font-bold tracking-tight text-gradient">
              Sarath.dev
            </a>
            <p className="text-xs sm:text-sm text-text-muted mt-1">
              Software Developer — Full-Stack Web Applications
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-text-muted">
            <a href="#about" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-primary transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-primary transition-colors">
              Experience
            </a>
            <a href="#education" className="hover:text-primary transition-colors">
              Education
            </a>
            <a href="#contact" className="hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center space-x-2.5">
            <a
              href="https://github.com/Sarath1730"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2 rounded-lg bg-white border border-blue-200 text-text-muted hover:text-primary hover:border-primary/50 transition-colors shadow-xs"
            >
              <FaGithub size={16} aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/sarath1730"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2 rounded-lg bg-white border border-blue-200 text-text-muted hover:text-primary hover:border-primary/50 transition-colors shadow-xs"
            >
              <FaLinkedin size={16} aria-hidden="true" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg btn-primary text-xs font-medium"
            >
              <span>Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="text-xs text-text-muted pt-6">
          © {new Date().getFullYear()} Sarath. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
