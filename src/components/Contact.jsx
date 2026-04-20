import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-outfit mb-4"
          >
            Get In <span className="text-primary">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-emerald-400 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Let's discuss your next project</h3>
            <p className="text-text-muted mb-8 leading-relaxed">
              I'm always open to discussing product design work or partnership opportunities.
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Email</p>
                  <a href="mailto:sarath.dev@example.com" className="text-lg font-medium text-white hover:text-primary transition-colors">sarath.dev@example.com</a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-white/5 hover:border-emerald-500/30 transition-colors">
                <div className="h-12 w-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Phone</p>
                  <a href="tel:+1234567890" className="text-lg font-medium text-white hover:text-emerald-400 transition-colors">+1 234 567 890</a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors">
                <div className="h-12 w-12 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Location</p>
                  <p className="text-lg font-medium text-white">India</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-2xl border border-white/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-muted mb-2">Your Name</label>
                  <input type="text" id="name" className="w-full bg-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-muted mb-2">Your Email</label>
                  <input type="email" id="email" className="w-full bg-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all" placeholder="john@example.com" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-text-muted mb-2">Subject</label>
                <input type="text" id="subject" className="w-full bg-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all" placeholder="Project Inquiry" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-muted mb-2">Message</label>
                <textarea id="message" rows="5" className="w-full bg-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none" placeholder="Hello, I'd like to talk about..."></textarea>
              </div>

              <button type="submit" className="w-full py-4 rounded-xl bg-primary text-white font-semibold flex items-center justify-center space-x-2 hover:bg-blue-600 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
