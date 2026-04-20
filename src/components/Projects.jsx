import { motion } from 'framer-motion';
import { ExternalLink, MessageCircle, ShoppingCart, Bot } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'WhatsApp Order Management System',
      description: 'An AI-based system to handle customer orders via WhatsApp, featuring auto-replies, automated order tracking, and management dashboard to reduce manual work.',
      imageIcon: <MessageCircle size={40} className="text-emerald-400" />,
      tags: ['Node.js', 'WhatsApp API', 'MongoDB', 'React'],
      github: '#',
      live: '#'
    },
    {
      title: 'E-commerce Website',
      description: 'A full-stack e-commerce platform with product listing, cart functionality, user authentication, and secure checkout simulation.',
      imageIcon: <ShoppingCart size={40} className="text-blue-400" />,
      tags: ['React', 'Spring Boot', 'MySQL', 'Tailwind'],
      github: '#',
      live: '#'
    },
    {
      title: 'AI Chatbot Project',
      description: 'An intelligent chatbot designed for customer interaction and automated query resolution. Built with NLP principles to handle varied user responses.',
      imageIcon: <Bot size={40} className="text-purple-400" />,
      tags: ['Python', 'React', 'FastAPI', 'NLP'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-outfit mb-4"
          >
            Featured <span className="text-primary">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-emerald-400 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-2xl overflow-hidden border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300 group hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="h-48 bg-surface/50 border-b border-white/5 flex items-center justify-center group-hover:bg-surface transition-colors relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="p-4 bg-bg/50 rounded-2xl backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  {project.imageIcon}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4 mt-auto pt-4 border-t border-white/5">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-sm font-medium text-white hover:text-primary transition-colors">
                    <FaGithub size={16} />
                    <span>Code</span>
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-sm font-medium text-white hover:text-emerald-400 transition-colors">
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
