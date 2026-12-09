import { useState } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Copy, Check, Send } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  contact: PortfolioData['contact'];
}

export default function ContactSection({ contact }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <section id="contact" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#F28AB9]">07. Contact</p>
            <h2 className="headline-balance mt-2 text-2xl font-bold tracking-tight text-[#F7F5F9] sm:text-3xl">
              {contact.heading}
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#B6AFC5]">
              {contact.subheading}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/12 bg-[#14121B] px-4 py-2.5 text-sm font-medium text-[#F7F5F9] transition-colors hover:border-[#F28AB9]/50 hover:text-[#F28AB9]"
              >
                <Linkedin className="h-4 w-4 text-[#F28AB9]" aria-hidden="true" />
                LinkedIn
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/12 bg-[#14121B] px-4 py-2.5 text-sm font-medium text-[#F7F5F9] transition-colors hover:border-[#F28AB9]/50 hover:text-[#F28AB9]"
              >
                <Github className="h-4 w-4 text-[#F28AB9]" aria-hidden="true" />
                GitHub
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="btn-pink-glow inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#F28AB9] px-5 py-2.5 text-sm font-semibold text-[#0C0B10] hover:bg-[#F9B8D5]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-[#B6AFC5]">
              <span className="font-mono text-xs text-[#F7F5F9]">{contact.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-[#B6AFC5] transition-colors hover:border-[#F28AB9]/40 hover:text-[#F28AB9]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F28AB9]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-[#14121B] p-6 sm:p-7"
            >
              <h3 className="text-lg font-semibold text-[#F7F5F9]">Send a Message</h3>
              <p className="mt-1 text-xs text-[#837B95]">
                Opens your default email client pre-addressed to {contact.email}.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#B6AFC5]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-4 py-2.5 text-sm text-[#F7F5F9] placeholder-[#837B95] focus:border-[#F28AB9] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#B6AFC5]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-4 py-2.5 text-sm text-[#F7F5F9] placeholder-[#837B95] focus:border-[#F28AB9] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#B6AFC5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hello Siwar, I would like to connect regarding..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0C0B10] px-4 py-2.5 text-sm text-[#F7F5F9] placeholder-[#837B95] focus:border-[#F28AB9] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="btn-pink-glow inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F28AB9] px-5 py-2.5 text-sm font-semibold text-[#0C0B10] hover:bg-[#F9B8D5]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Email
                  </button>

                  {submittedNotice && (
                    <span className="text-xs text-[#F28AB9]">
                      Email draft prepared.
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
