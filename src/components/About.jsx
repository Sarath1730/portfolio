import { motion } from 'framer-motion';
import { User, GraduationCap, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-outfit mb-4"
          >
            About <span className="text-primary">Me</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-emerald-400 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group"
          >
            <div className="h-14 w-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
              <User size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Who I Am</h3>
            <p className="text-text-muted leading-relaxed">
              I am a passionate Full Stack Developer with a strong foundation in modern web technologies. I love solving complex problems and turning ideas into scalable, efficient applications.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-colors group"
          >
            <div className="h-14 w-14 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <GraduationCap size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Education</h3>
            <p className="text-text-muted leading-relaxed">
              I hold a Master of Computer Applications (MCA) degree. My academic journey polished my analytical skills and gave me a deep understanding of software engineering principles.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors group"
          >
            <div className="h-14 w-14 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 mb-6 group-hover:bg-purple-500 group-hover:text-white transition-all">
              <Target size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">My Goal</h3>
            <p className="text-text-muted leading-relaxed">
              To become an expert full stack developer and work on real-time impactful projects. I constantly learn new tools and frameworks to stay ahead in the tech landscape.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
