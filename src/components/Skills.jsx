import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaNodeJs } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiPostgresql } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'HTML5', icon: <FaHtml5 className="text-accent" />, level: 90 },
        { name: 'CSS3', icon: <FaCss3Alt className="text-secondary" />, level: 85 },
        { name: 'JavaScript', icon: <FaJs className="text-yellow-400" />, level: 80 },
        { name: 'React.js', icon: <FaReact className="text-secondary" />, level: 65 },
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Java', icon: <FaJava className="text-orange-500" />, level: 80 },
        { name: 'Spring Boot', icon: <SiSpringboot className="text-green-500" />, level: 75 },
        { name: 'Node.js', icon: <FaNodeJs className="text-green-400" />, level: 60 },
      ]
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MySQL', icon: <SiMysql className="text-blue-400" />, level: 80 },
        { name: 'PostgreSQL', icon: <SiPostgresql className="text-secondary" />, level: 75 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white"
          >
            Technical <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="glass-card p-8 rounded-3xl group"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-primary/20 pb-4 group-hover:text-secondary transition-colors">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2 items-center">
                      <div className="flex items-center space-x-3">
                        <div className="p-1.5 bg-surface rounded-md border border-primary/20 shadow-[0_0_10px_rgba(139,92,246,0.1)]">
                          <span className="text-lg">{skill.icon}</span>
                        </div>
                        <span className="text-sm font-medium text-text-muted">{skill.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-secondary">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-surface rounded-full h-[4px] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                        className="bg-gradient-to-r from-primary to-secondary h-full rounded-full relative"
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 blur-[2px]"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
