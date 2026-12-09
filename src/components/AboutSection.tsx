import { motion } from 'motion/react';
import type { PortfolioData } from '../data/portfolioData';

interface AboutSectionProps {
  about: PortfolioData['about'];
}

export default function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs text-[#F28AB9]">01. About Me</p>
          <h2 className="headline-balance mt-2 max-w-3xl text-2xl font-bold tracking-tight text-[#F7F5F9] sm:text-3xl">
            {about.heading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[68ch] text-base leading-relaxed text-[#B6AFC5]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4">
                <p className="mb-3 font-mono text-xs text-[#837B95]">Primary Direction</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#F7F5F9]">
                  {about.focusAreas.map((area, idx) => (
                    <span key={area} className="inline-flex items-center gap-4">
                      <span>{area}</span>
                      {idx < about.focusAreas.length - 1 && (
                        <span className="text-[#F28AB9]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#14121B] p-7">
                <h3 className="text-base font-semibold text-[#F7F5F9]">
                  Languages &amp; Communication
                </h3>
                <p className="mt-1 text-sm text-[#837B95]">
                  Multilingual readiness for international collaboration.
                </p>

                <div className="mt-6 divide-y divide-white/8">
                  {about.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between py-3.5 text-sm"
                    >
                      <span className="font-medium text-[#F7F5F9]">{lang.name}</span>
                      <span className="font-mono text-xs text-[#F28AB9]">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
