import { motion } from 'framer-motion';
import { ExternalLink, MessageCircle, Layout, Bot } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'WhatsApp Order Management System',
      description: 'An AI-based system to handle customer orders via WhatsApp, featuring auto-replies, automated order tracking, and management dashboard to reduce manual work.',
      imageIcon: <MessageCircle size={32} className="text-white" />,
      tags: ['Node.js', 'WhatsApp API', 'PostgreSQL', 'React'],
      github: '#',
      live: '#'
    },
    {
      title: 'Personal Portfolio Website',
      description: 'A modern, fully responsive personal portfolio designed with a sleek dark aesthetic, glassmorphism UI, and smooth Framer Motion animations to showcase projects and skills.',
      imageIcon: <Layout size={32} className="text-white" />,
      tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      github: '#',
      live: '#'
    },
    {
      title: 'AI Chatbot Project',
      description: 'An intelligent chatbot designed for customer interaction and automated query resolution. Built with NLP principles to handle varied user responses.',
      imageIcon: <Bot size={32} className="text-white" />,
      tags: ['Python', 'React', 'FastAPI', 'LLM'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden flex flex-col group"
            >
              <div className="h-48 bg-surface/80 flex items-center justify-center relative overflow-hidden border-b border-primary/10">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-50"></div>
                <div className="p-5 bg-primary/10 rounded-2xl border border-primary/20 group-hover:bg-primary/20 transition-all duration-300 relative z-10 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  {project.imageIcon}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow bg-surface/40">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[11px] font-medium px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-6 mt-auto pt-4 border-t border-white/5">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-sm font-medium text-text-muted hover:text-primary transition-colors">
                    <FaGithub size={16} />
                    <span>Code</span>
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-sm font-medium text-text-muted hover:text-secondary transition-colors">
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
