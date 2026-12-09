import { motion } from 'motion/react';
import { Award, BookOpen, Users } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface CredentialsSectionProps {
  education: PortfolioData['education'];
  certifications: PortfolioData['certifications'];
  leadership: PortfolioData['leadership'];
}

export default function CredentialsSection({
  education,
  certifications,
  leadership,
}: CredentialsSectionProps) {
  return (
    <section id="credentials" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-6 space-y-20">
        {/* Education & Certifications Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs text-[#F28AB9]">04. Education &amp; Certifications</p>
          <h2 className="headline-balance mt-2 text-2xl font-bold tracking-tight text-[#F7F5F9] sm:text-3xl">
            Academic Background &amp; Verified Credentials
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Education Column */}
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-center gap-2.5 text-sm font-semibold text-[#F7F5F9]">
                <BookOpen className="h-4 w-4 text-[#F28AB9]" aria-hidden="true" />
                <span>Education</span>
              </div>

              <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#14121B] px-6">
                {education.map((item) => (
                  <div key={item.id} className="py-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#F28AB9]">
                      <span className="tabular-nums">{item.period}</span>
                      {item.group && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.group}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-[#F7F5F9]">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#F9B8D5]">
                      {item.institution}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B6AFC5]">
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Column */}
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-2.5 text-sm font-semibold text-[#F7F5F9]">
                <Award className="h-4 w-4 text-[#F28AB9]" aria-hidden="true" />
                <span>Certifications</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {certifications.map((cert, index) => (
                  <div
                    key={cert.id}
                    className={`pink-card-glow rounded-2xl border border-white/10 bg-[#14121B] p-5 ${
                      index === 0 ? 'sm:col-span-2 border-[#F28AB9]/30' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="tabular-nums text-[#F28AB9]">{cert.date}</span>
                      <span className="text-[#837B95]">{cert.status}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold leading-snug text-[#F7F5F9]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#B6AFC5]">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Leadership & Activities */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-white/8 pt-16"
        >
          <div className="flex items-center gap-2.5">
            <Users className="h-4 w-4 text-[#F28AB9]" aria-hidden="true" />
            <p className="font-mono text-xs text-[#F28AB9]">05. Leadership &amp; Activities</p>
          </div>

          <h2 className="headline-balance mt-2 text-2xl font-bold tracking-tight text-[#F7F5F9] sm:text-3xl">
            Community Impact &amp; International Collaboration
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {leadership.map((item) => (
              <article
                key={item.id}
                className="pink-card-glow flex flex-col rounded-2xl border border-white/10 bg-[#14121B] p-6"
              >
                <div className="font-mono text-xs tabular-nums text-[#F28AB9]">
                  {item.period}
                </div>
                <h3 className="mt-2.5 text-lg font-bold text-[#F7F5F9]">
                  {item.organization}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#F9B8D5]">{item.role}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B6AFC5]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
