import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const RESUME_URL = import.meta.env.VITE_RESUME_URL?.trim() || '';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ onResumeUnavailable }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-border shadow-xs'
          : 'bg-white/50 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary navigation" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a
            href="#home"
            className="text-lg sm:text-xl font-bold tracking-tight text-text hover:text-secondary transition-colors"
          >
            Sarath<span className="text-primary">.dev</span>
          </a>

          <div className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-text-muted hover:text-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-blue-50 border border-blue-200/80"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center">
            {RESUME_URL ? (
              <a
                href={RESUME_URL}
                download
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg btn-primary text-sm font-medium"
              >
                <span>Resume</span>
                <Download size={15} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onResumeUnavailable}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg btn-primary text-sm font-medium cursor-pointer"
              >
                <span>Resume</span>
                <Download size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-muted hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-2 border border-border bg-surface transition-colors"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          aria-hidden={!isOpen}
          inert={!isOpen ? true : undefined}
          className={`lg:hidden overflow-hidden transition-all duration-200 ${
            isOpen
              ? 'pb-4 pt-2 border-t border-border max-h-[28rem] opacity-100 visible'
              : 'max-h-0 opacity-0 invisible pointer-events-none'
          }`}
        >
          <div className="bg-surface border border-border rounded-lg p-2 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  tabIndex={isOpen ? 0 : -1}
                  className={`block px-3.5 py-2.5 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-elevated text-text'
                      : 'text-text-muted hover:text-text hover:bg-elevated/60'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-2 border-t border-border mt-2">
              {RESUME_URL ? (
                <a
                  href={RESUME_URL}
                  download
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-2.5 rounded-md btn-primary text-sm font-medium"
                >
                  <span>Download Resume</span>
                  <Download size={15} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => {
                    setIsOpen(false);
                    onResumeUnavailable?.();
                  }}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-2.5 rounded-md btn-primary text-sm font-medium cursor-pointer"
                >
                  <span>Download Resume</span>
                  <Download size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
