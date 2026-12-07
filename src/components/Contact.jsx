import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useState, useRef, useEffect } from 'react';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() || '';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!CONTACT_ENDPOINT) {
      setError('Contact form is not configured yet. Set VITE_CONTACT_ENDPOINT to enable submissions.');
      return;
    }

    setIsSubmitting(true);
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message. Please try again later.');
      }

      setSubmitted(true);
      form.reset();

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            Let&apos;s Connect
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="surface-card rounded-xl p-6">
              <h3 className="text-lg font-bold text-text mb-2">
                Open to Software Engineering Opportunities
              </h3>
              <p className="text-sm text-text-muted leading-relaxed mb-5">
                I welcome discussions around full-stack developer roles, technical interviews, and collaborative web projects. Send a message using the form or connect via LinkedIn and GitHub.
              </p>

              <div className="flex items-center space-x-3 pt-4 border-t border-border">
                <a
                  href="https://github.com/Sarath1730"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-bg-secondary border border-border text-xs font-medium text-text-muted hover:text-text hover:border-primary/50 transition-colors"
                >
                  <FaGithub size={14} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/sarath1730"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-bg-secondary border border-border text-xs font-medium text-text-muted hover:text-text hover:border-primary/50 transition-colors"
                >
                  <FaLinkedin size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="surface-card rounded-xl p-5 flex items-center space-x-4">
              <div className="h-10 w-10 rounded-lg bg-elevated border border-border flex items-center justify-center text-secondary shrink-0">
                <Mail size={18} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-text-muted font-medium">Email</p>
                {CONTACT_EMAIL ? (
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm font-semibold text-text hover:text-secondary transition-colors truncate block"
                  >
                    {CONTACT_EMAIL}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-text-muted">Available via contact form</p>
                )}
              </div>
            </div>

            <div className="surface-card rounded-xl p-5 flex items-center space-x-4">
              <div className="h-10 w-10 rounded-lg bg-elevated border border-border flex items-center justify-center text-secondary shrink-0">
                <MapPin size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium">Location</p>
                <p className="text-sm font-semibold text-text">India</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7 surface-card rounded-xl p-6 sm:p-8"
          >
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Role or project inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Write your message..."
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center space-x-2.5 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm"
                >
                  <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-center space-x-2.5 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-sm"
                >
                  <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
                  <span>Thank you. Your message has been sent.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className="w-full py-3.5 rounded-lg btn-primary font-semibold text-sm flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{isSubmitting ? 'Sending...' : submitted ? 'Message Sent' : 'Send Message'}</span>
                {submitted ? (
                  <CheckCircle2 size={16} aria-hidden="true" />
                ) : (
                  <Send size={16} className={isSubmitting ? 'animate-pulse' : ''} aria-hidden="true" />
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
