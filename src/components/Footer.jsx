import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-primary/20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-text-muted text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} Sarath. All rights reserved.
        </p>

        <div className="flex items-center space-x-1 text-sm text-text-muted">
          <span>Built with</span>
          <Heart size={14} className="text-accent fill-current animate-pulse drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
          <span>using React & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
