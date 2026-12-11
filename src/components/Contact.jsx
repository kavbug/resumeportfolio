import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';
import { sendPortfolioEmail, validateContactForm } from '../utils/contactEmail';
import SectionHeader from './SectionHeader';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot field for basic bot/spam protection
};

const SUBMIT_COOLDOWN_SECONDS = 30;
const MIN_HUMAN_INTERACTION_MS = 1200;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mountedAtRef = useRef(0);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (cooldownSeconds <= 0) return undefined;
    const timer = setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent concurrent or duplicate rapid submissions
    if (isSubmittingRef.current || status === 'loading') {
      return;
    }

    if (cooldownSeconds > 0) {
      setStatus('error');
      setFeedbackMessage(
        `Please wait ${cooldownSeconds}s before sending another message to prevent duplicate submissions.`,
      );
      return;
    }

    // Basic spam protection: honeypot or instant non-human submit
    if (formData.website.trim() !== '') {
      setStatus('error');
      setFeedbackMessage('Submission blocked by spam protection.');
      return;
    }

    if (Date.now() - mountedAtRef.current < MIN_HUMAN_INTERACTION_MS) {
      setStatus('error');
      setFeedbackMessage('Please take a moment to review your message before sending.');
      return;
    }

    const { isValid, errors: validationErrors, sanitized } = validateContactForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      setStatus('idle');
      setFeedbackMessage('');
      return;
    }

    isSubmittingRef.current = true;
    setStatus('loading');
    setFeedbackMessage('');

    try {
      await sendPortfolioEmail(sanitized);
      setFormData(INITIAL_FORM);
      setErrors({});
      setStatus('success');
      setFeedbackMessage("Your message has been sent successfully! I'll get back to you soon.");
      setCooldownSeconds(SUBMIT_COOLDOWN_SECONDS);
    } catch (error) {
      setStatus('error');
      setFeedbackMessage(
        error?.message ||
          `Unable to send your message right now. Please try again or email ${PERSONAL_INFO.email} directly.`,
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard may be restricted in non-HTTPS previews; mailto link remains active.
    }
  };

  const isLoading = status === 'loading';
  const isSubmitDisabled = isLoading || cooldownSeconds > 0;

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Have an opportunity, project idea, or just want to connect? I'd love to hear from you!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 min-w-0 group"
              >
                <div className="p-3 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-600 dark:text-violet-300 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate group-hover:text-violet-600 dark:group-hover:text-cyan-300 transition-colors">
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-violet-600 dark:hover:text-cyan-300 transition-colors cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <a
              href={PERSONAL_INFO.phoneHref}
              className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:-translate-y-0.5"
            >
              <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-500/25 text-blue-600 dark:text-blue-300 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Phone
                </div>
                <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {PERSONAL_INFO.phone}
                </div>
              </div>
            </a>

            {/* Location Card */}
            <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/25 text-cyan-600 dark:text-cyan-300 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location
                </div>
                <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.location}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 flex items-center justify-between gap-2 group hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="w-5 h-5 text-blue-500" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    LinkedIn
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 flex items-center justify-between gap-2 group hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="w-5 h-5 text-violet-500 dark:text-slate-200" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    GitHub
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/5 dark:shadow-black/30"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot field for bot filtering */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Full Name <span className="text-cyan-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={isLoading}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/75 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/60 disabled:opacity-60"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email Address <span className="text-cyan-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={isLoading}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/75 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/60 disabled:opacity-60"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Subject <span className="text-cyan-500">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  disabled={isLoading}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/75 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/60 disabled:opacity-60"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1 text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message <span className="text-cyan-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={isLoading}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/75 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/60 resize-y disabled:opacity-60"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitDisabled}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 shadow-lg shadow-blue-600/20 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {cooldownSeconds > 0 && status !== 'loading' && (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Ready for another message in {cooldownSeconds}s
                  </span>
                )}
              </div>
            </form>

            {/* Delivery Feedback Banners */}
            {status === 'success' && feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 px-4 py-3.5 flex items-start gap-3 text-sm text-emerald-800 dark:text-emerald-300"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feedbackMessage}</span>
              </div>
            )}

            {status === 'error' && feedbackMessage && (
              <div
                role="alert"
                aria-live="assertive"
                className="mt-5 rounded-xl border border-rose-500/35 bg-rose-500/12 px-4 py-3.5 flex items-start gap-3 text-sm text-rose-800 dark:text-rose-300"
              >
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>{feedbackMessage}</p>
                  <p className="text-xs text-rose-700/85 dark:text-rose-200/80">
                    You can also reach me directly at{' '}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="underline font-medium hover:text-rose-900 dark:hover:text-white"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
