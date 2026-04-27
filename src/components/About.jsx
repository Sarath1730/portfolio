import { motion } from 'framer-motion';
import { User, GraduationCap, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 rounded-3xl group"
          >
            <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary/20 transition-all shadow-[0_0_15px_rgba(139,92,246,0.1)] group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <User size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white group-hover:text-secondary transition-colors">Who I Am</h3>
            <p className="text-text-muted leading-relaxed text-sm">
              I am a passionate Full Stack Developer with a strong foundation in modern web technologies. I love solving complex problems and turning ideas into scalable, efficient applications.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 rounded-3xl group"
          >
            <div className="h-12 w-12 bg-secondary/10 border border-secondary/20 rounded-xl flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary/20 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <GraduationCap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white group-hover:text-primary transition-colors">Education</h3>
            <p className="text-text-muted leading-relaxed text-sm">
              I hold a Master of Computer Applications (MCA) degree. My academic journey polished my analytical skills and gave me a deep understanding of software engineering principles.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 rounded-3xl group"
          >
            <div className="h-12 w-12 bg-accent/10 border border-accent/20 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent/20 transition-all shadow-[0_0_15px_rgba(244,63,94,0.1)] group-hover:shadow-[0_0_20px_rgba(244,63,94,0.3)]">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white group-hover:text-secondary transition-colors">My Goal</h3>
            <p className="text-text-muted leading-relaxed text-sm">
              To become an expert full stack developer and work on real-time impactful projects. I constantly learn new tools and frameworks to stay ahead in the tech landscape.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
