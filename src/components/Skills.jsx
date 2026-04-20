import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaNodeJs } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiPostgresql, SiTailwindcss } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" />, level: 90 },
        { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" />, level: 85 },
        { name: 'JavaScript', icon: <FaJs className="text-[#F7DF1E]" />, level: 80 },
        { name: 'React.js', icon: <FaReact className="text-[#61DAFB]" />, level: 75 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06B6D4]" />, level: 85 },
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Java', icon: <FaJava className="text-[#007396]" />, level: 80 },
        { name: 'Spring Boot', icon: <SiSpringboot className="text-[#6DB33F]" />, level: 75 },
        { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" />, level: 60 },
      ]
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" />, level: 80 },
        { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#336791]" />, level: 75 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-outfit mb-4"
          >
            Technical <span className="text-primary">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-emerald-400 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-white/5"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-3">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2 items-center">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">{skill.icon}</span>
                        <span className="text-sm font-medium text-text-muted">{skill.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-primary">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                        className="bg-gradient-to-r from-primary to-emerald-400 h-2 rounded-full"
                      ></motion.div>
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
