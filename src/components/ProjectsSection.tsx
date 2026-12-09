import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, X, ArrowUpRight, ImagePlus } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onEditProjectClick?: () => void;
}

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  if (project.screenshotUrl) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`${project.title} screenshot`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    );
  }

  if (project.visualTheme === 'falousa') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1B1522] via-[#14121B] to-[#261624] p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px] text-[#B6AFC5]">
          <span className="font-serif italic text-[#F28AB9]">Falousa Food</span>
          <span className="font-mono text-[10px] text-[#837B95]">Menu · Chatbot</span>
        </div>
        <div className="my-auto grid grid-cols-3 gap-2.5">
          <div className="col-span-2 space-y-2 rounded-lg border border-white/8 bg-[#0C0B10]/70 p-3">
            <div className="text-xs font-semibold text-[#F7F5F9]">Signature Dishes</div>
            <div className="h-1.5 w-3/4 rounded bg-[#F28AB9]/45" />
            <div className="h-1.5 w-1/2 rounded bg-white/15" />
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-[#F28AB9]/25 bg-[#F28AB9]/10 p-2.5 text-[10px] text-[#F9B8D5]">
            <span>Assistant</span>
            <span className="font-mono text-[9px] text-[#F7F5F9]">Ask menu</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#837B95]">
          <span>Screenshot Placeholder</span>
          <span className="font-mono text-[#F28AB9]">HTML · CSS · JS</span>
        </div>
      </div>
    );
  }

  if (project.visualTheme === 'workshop') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0E0D14] p-5 font-mono">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-[#837B95]">
          <span>workshop_main.c</span>
          <span className="text-[#F28AB9]">C99</span>
        </div>
        <div className="my-auto space-y-1.5 text-[11px] leading-relaxed text-[#B6AFC5]">
          <div>
            <span className="text-[#F28AB9]">1.</span> Add Workshop Record
          </div>
          <div>
            <span className="text-[#F28AB9]">2.</span> Search Equipment &amp; Stock
          </div>
          <div>
            <span className="text-[#F28AB9]">3.</span> Update Maintenance Log
          </div>
          <div className="text-[#837B95]">&gt; Select option: _</div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#837B95]">
          <span>Screenshot Placeholder</span>
          <span className="text-[#F28AB9]">C Programming</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#14121B] via-[#191525] to-[#231524] p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px]">
        <span className="font-semibold text-[#F7F5F9]">ESSECT Info Club</span>
        <span className="font-mono text-[10px] text-[#F28AB9]">Events · Workshops</span>
      </div>
      <div className="my-auto grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/10 bg-[#0C0B10]/70 p-3">
          <div className="font-mono text-[10px] text-[#F28AB9]">Workshops</div>
          <div className="mt-1 text-xs font-medium text-[#F7F5F9]">Web &amp; Coding</div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#0C0B10]/70 p-3">
          <div className="font-mono text-[10px] text-[#F28AB9]">Community</div>
          <div className="mt-1 text-xs font-medium text-[#F7F5F9]">Student Hub</div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] text-[#837B95]">
        <span>Screenshot Placeholder</span>
        <span className="font-mono text-[#F28AB9]">HTML · CSS · JS</span>
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects, onEditProjectClick }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-[#F28AB9]">03. Projects</p>
              <h2 className="headline-balance mt-2 text-2xl font-bold tracking-tight text-[#F7F5F9] sm:text-3xl">
                Selected Academic &amp; Development Work
              </h2>
            </div>

            {onEditProjectClick && (
              <button
                type="button"
                onClick={onEditProjectClick}
                className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-[#B6AFC5] transition-colors hover:border-[#F28AB9]/40 hover:text-[#F28AB9]"
              >
                <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Screenshots / Edit Links
              </button>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="pink-card-glow group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14121B]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative h-52 w-full overflow-hidden border-b border-white/8 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28AB9]"
                  aria-label={`Inspect ${project.title} details`}
                >
                  <ProjectVisualPreview project={project} />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#F28AB9]">
                    <span className="tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate text-[#B6AFC5]">
                      {project.technologies.join(' / ')}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#F7F5F9]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B6AFC5]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/8 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7F5F9] transition-colors hover:text-[#F28AB9]"
                    >
                      Project Details
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#B6AFC5] transition-colors hover:border-[#F28AB9]/45 hover:text-[#F28AB9]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#14121B] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-[#F28AB9]">
                  {selectedProject.category} · {selectedProject.year}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold text-[#F7F5F9]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#B6AFC5] transition-colors hover:border-[#F28AB9]/40 hover:text-[#F7F5F9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 h-56 overflow-hidden rounded-xl border border-white/10">
              <ProjectVisualPreview project={selectedProject} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#B6AFC5]">
              {selectedProject.description}
            </p>

            <div className="mt-5">
              <p className="font-mono text-xs text-[#837B95]">Key Highlights</p>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#F7F5F9]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28AB9]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="font-mono text-xs text-[#B6AFC5]">
                Stack: {selectedProject.technologies.join(' · ')}
              </div>

              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pink-glow inline-flex items-center gap-2 rounded-xl bg-[#F28AB9] px-4 py-2 text-xs font-semibold text-[#0C0B10] hover:bg-[#F9B8D5]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Open GitHub Repository
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
