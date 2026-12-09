import { motion } from 'motion/react';
import { ArrowRight, FileText, Mail, MapPin, GraduationCap } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  home: PortfolioData['home'];
}

const MARQUEE_TOPICS = [
  'Business Computing',
  'ESSECT Tunis · Group G3',
  'Web Development',
  'IT Project Management',
  'C & Java Programming',
  'SQL & UML Modeling',
  'Hedera Certified',
  'Enactus & Scouts',
];

export default function HeroSection({ home }: HeroSectionProps) {
  const headlineParts = home.headline.split('digital experiences.');
  const hasStyledSplit = headlineParts.length === 2;

  return (
    <section id="home" className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-14">
      <div className="pink-ambient-glow pointer-events-none absolute inset-x-0 top-0 h-[440px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="mb-4 text-sm font-medium text-[#F28AB9]">
              {home.title}
            </p>

            <h1 className="headline-balance mb-6 text-4xl font-bold tracking-tight text-[#F7F5F9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {hasStyledSplit ? (
                <>
                  {headlineParts[0]}
                  <span className="font-serif font-medium italic text-[#F28AB9]">
                    digital experiences.
                  </span>
                  {headlineParts[1]}
                </>
              ) : (
                home.headline
              )}
            </h1>

            <p className="mb-8 max-w-[60ch] text-base leading-relaxed text-[#B6AFC5]">
              {home.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-pink-glow inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#F28AB9] px-5 py-2.5 text-sm font-semibold text-[#0C0B10] hover:bg-[#F9B8D5]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#cv"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#F28AB9]/35 bg-[#F28AB9]/10 px-5 py-2.5 text-sm font-semibold text-[#F7F5F9] transition-colors hover:border-[#F28AB9] hover:bg-[#F28AB9]/20"
              >
                <FileText className="h-4 w-4 text-[#F28AB9]" aria-hidden="true" />
                Go to CV
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/10 px-5 py-2.5 text-sm font-medium text-[#B6AFC5] transition-colors hover:border-white/25 hover:text-[#F7F5F9]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </a>
            </div>
          </motion.div>

          {/* Right Profile Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="pink-card-glow relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#14121B] p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#F28AB9]/15 blur-3xl"
              />

              <div className="relative flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="font-mono text-xs text-[#F28AB9]">Portfolio Profile</span>
                  <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#F7F5F9]">
                    {home.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#B6AFC5]">ESSECT · Group G3</p>
                </div>

                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#F28AB9]/30 bg-[#1B1825] font-serif text-xl font-semibold italic text-[#F28AB9] shadow-[0_0_24px_-8px_rgba(242,138,185,0.5)]"
                >
                  SG
                </div>
              </div>

              <div className="relative my-6 space-y-4">
                <div className="flex items-start gap-3 text-sm">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#F28AB9]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F7F5F9]">Second-Year Business Computing</p>
                    <p className="text-xs text-[#837B95]">
                      Management, Web Engineering, Databases &amp; AI
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28AB9]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F7F5F9]">{home.location}</p>
                    <p className="text-xs text-[#837B95]">{home.availability}</p>
                  </div>
                </div>
              </div>

              <div className="relative rounded-xl border border-white/8 bg-[#0C0B10]/70 p-4 font-mono text-xs leading-relaxed text-[#B6AFC5]">
                <div className="mb-1.5 text-[#837B95]">profile.summary</div>
                <div>
                  <span className="text-[#F28AB9]">focus</span>: &quot;IT Project Management &amp; Web&quot;
                </div>
                <div>
                  <span className="text-[#F28AB9]">stack</span>: [&quot;HTML&quot;, &quot;CSS&quot;, &quot;JS&quot;, &quot;C&quot;, &quot;Java&quot;, &quot;SQL&quot;]
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Highlights Row below the split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
          <div>
            <p className="font-mono text-xs text-[#837B95]">Academic Track</p>
            <p className="mt-1 text-base font-semibold text-[#F7F5F9]">ESSECT · Group G3</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#837B95]">Core Focus</p>
            <p className="mt-1 text-base font-semibold text-[#F7F5F9]">Web &amp; IT Projects</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#837B95]">Featured Builds</p>
            <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#F7F5F9]">
              3 Key Projects
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#837B95]">Scouting Tenure</p>
            <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#F7F5F9]">
              Member Since 2019
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Section Divider Marquee Ribbon */}
      <div className="mt-14 overflow-hidden border-y border-white/8 bg-[#14121B]/60 py-3">
        <div className="animate-marquee">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, idx) => (
            <div
              key={`${topic}-${idx}`}
              className="flex items-center whitespace-nowrap text-xs font-medium text-[#837B95]"
            >
              <span className="px-5">{topic}</span>
              <span className="text-[#F28AB9]" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
