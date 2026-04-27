import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Extract data from the form
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Check the submitted data in your browser's Developer Tools Console (F12)
    console.log("Form Submitted Data:", data);

    // Simulate network request (Replace this with real API call like EmailJS or Formspree)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      e.target.reset(); // Reset form fields
      setTimeout(() => setSubmitted(false), 5000); // Hide success message after 5s
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Let's discuss your next <span className="text-primary">project</span></h3>
              <p className="text-text-muted mb-8 leading-relaxed text-sm md:text-base">
                I'm always open to discussing product design work or partnership opportunities.
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-6 p-6 glass-card rounded-2xl hover:-translate-y-1 transition-transform group">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary/20 transition-all shadow-[0_0_15px_rgba(139,92,246,0.1)]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted font-medium mb-1">Email</p>
                  <a href="mailto:sarath.dev@example.com" className="text-lg font-semibold text-white group-hover:text-primary transition-colors">sarath.dev@example.com</a>
                </div>
              </div>

              <div className="flex items-center space-x-6 p-6 glass-card rounded-2xl hover:-translate-y-1 transition-transform group">
                <div className="h-12 w-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary border border-secondary/20 group-hover:bg-secondary/20 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted font-medium mb-1">Phone</p>
                  <a href="tel:+1234567890" className="text-lg font-semibold text-white group-hover:text-secondary transition-colors">+1 234 567 890</a>
                </div>
              </div>

              <div className="flex items-center space-x-6 p-6 glass-card rounded-2xl hover:-translate-y-1 transition-transform group">
                <div className="h-12 w-12 bg-accent/10 rounded-full flex items-center justify-center text-accent border border-accent/20 group-hover:bg-accent/20 transition-all shadow-[0_0_15px_rgba(244,63,94,0.1)]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted font-medium mb-1">Location</p>
                  <p className="text-lg font-semibold text-white group-hover:text-accent transition-colors">India</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 sm:p-10 rounded-3xl relative"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">Your Name</label>
                  <input type="text" id="name" name="name" required className="w-full bg-surface/50 border border-primary/20 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">Your Email</label>
                  <input type="email" id="email" name="email" required className="w-full bg-surface/50 border border-primary/20 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface transition-all" placeholder="john@example.com" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-white mb-2">Subject</label>
                <input type="text" id="subject" name="subject" required className="w-full bg-surface/50 border border-primary/20 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface transition-all" placeholder="Project Inquiry" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">Message</label>
                <textarea id="message" name="message" required rows="5" className="w-full bg-surface/50 border border-primary/20 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface transition-all resize-none" placeholder="Hello, I'd like to talk about..."></textarea>
              </div>

              <button type="submit" disabled={isSubmitting || submitted} className="w-full py-4 rounded-lg bg-gradient-btn text-white font-semibold text-base flex items-center justify-center space-x-3 transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] disabled:opacity-70 disabled:cursor-not-allowed">
                <span>{isSubmitting ? 'Sending...' : submitted ? 'Message Sent!' : 'Send Message'}</span>
                {submitted ? <CheckCircle2 size={18} className="text-green-400" /> : <Send size={18} className={isSubmitting ? 'animate-pulse' : ''} />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
