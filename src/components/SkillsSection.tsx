import { useState } from 'react';
import { motion } from 'motion/react';
import type { PortfolioData } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: PortfolioData['skills'];
}

type SkillFilter = 'all' | 'technical' | 'soft' | 'interests';

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const tabs: { key: SkillFilter; label: string }[] = [
    { key: 'all', label: 'All Capabilities' },
    { key: 'technical', label: 'Technical Stack' },
    { key: 'soft', label: 'Soft Skills' },
    { key: 'interests', label: 'Interests' },
  ];

  const showTechnical = filter === 'all' || filter === 'technical';
  const showSoft = filter === 'all' || filter === 'soft';
  const showInterests = filter === 'all' || filter === 'interests';

  return (
    <section id="skills" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs text-[#F28AB9]">02. Skills &amp; Interests</p>
              <h2 className="headline-balance mt-2 text-2xl font-bold tracking-tight text-[#F7F5F9] sm:text-3xl">
                Technical Toolkit &amp; Personal Strengths
              </h2>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#14121B] p-1"
            >
              {tabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#F28AB9] text-[#0C0B10]'
                        : 'text-[#B6AFC5] hover:text-[#F7F5F9]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-6 ${
              filter === 'all' ? 'lg:grid-cols-12' : 'lg:grid-cols-1'
            }`}
          >
            {showTechnical && (
              <div
                className={`rounded-2xl border border-white/10 bg-[#14121B] p-7 ${
                  filter === 'all' ? 'lg:col-span-6' : ''
                }`}
              >
                <div className="flex items-baseline justify-between border-b border-white/8 pb-4">
                  <h3 className="text-lg font-semibold text-[#F7F5F9]">Technical Skills</h3>
                  <span className="font-mono text-xs tabular-nums text-[#837B95]">
                    {skills.technical.length} tools
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {skills.technical.map((skill, idx) => (
                    <div
                      key={skill}
                      className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0C0B10]/65 px-3.5 py-2.5 transition-colors hover:border-[#F28AB9]/35"
                    >
                      <span className="text-sm font-medium text-[#F7F5F9]">{skill}</span>
                      <span className="font-mono text-[11px] tabular-nums text-[#837B95]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showSoft && (
              <div
                className={`rounded-2xl border border-white/10 bg-[#14121B] p-7 ${
                  filter === 'all' ? 'lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-baseline justify-between border-b border-white/8 pb-4">
                  <h3 className="text-lg font-semibold text-[#F7F5F9]">Soft Skills</h3>
                  <span className="font-mono text-xs tabular-nums text-[#837B95]">
                    {skills.soft.length} traits
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-white/8">
                  {skills.soft.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between py-3 text-sm text-[#B6AFC5]"
                    >
                      <span className="font-medium text-[#F7F5F9]">{item}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F28AB9]/70" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {showInterests && (
              <div
                className={`rounded-2xl border border-white/10 bg-[#14121B] p-7 ${
                  filter === 'all' ? 'lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-baseline justify-between border-b border-white/8 pb-4">
                  <h3 className="text-lg font-semibold text-[#F7F5F9]">Interests</h3>
                  <span className="font-mono text-xs tabular-nums text-[#837B95]">
                    {skills.interests.length} fields
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-white/8">
                  {skills.interests.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between py-3 text-sm text-[#B6AFC5]"
                    >
                      <span className="font-medium text-[#F7F5F9]">{item}</span>
                      <span className="font-mono text-xs text-[#F28AB9]" aria-hidden="true">
                        &rarr;
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
