import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Download, Eye, EyeOff, FileText, ExternalLink, Upload } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface CvSectionProps {
  cv: PortfolioData['cv'];
  onUpdateCvFile: (fileUrl: string, fileName: string) => void;
}

export default function CvSection({ cv, onUpdateCvFile }: CvSectionProps) {
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateCvFile(reader.result, file.name);
        setShowPreview(true);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="cv" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#F28AB9]/25 bg-[#14121B] p-8 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#F28AB9]/12 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#F28AB9]">06. Curriculum Vitae</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F7F5F9] sm:text-3xl">
                {cv.title}
              </h2>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#B6AFC5] sm:text-base">
                {cv.subtitle}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {cv.summaryPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs text-[#B6AFC5]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28AB9]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <div className="w-full max-w-sm rounded-xl border border-white/10 bg-[#0C0B10]/75 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F28AB9]/30 bg-[#F28AB9]/10 text-[#F28AB9]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F7F5F9]">
                      {cv.fileName}
                    </p>
                    <p className="font-mono text-xs text-[#837B95]">
                      PDF Document · Updated {cv.lastUpdated}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={cv.fileUrl}
                    download={cv.fileName}
                    className="btn-pink-glow inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F28AB9] px-4 py-2.5 text-sm font-semibold text-[#0C0B10] hover:bg-[#F9B8D5]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV (PDF)
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowPreview((prev) => !prev)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-[#F7F5F9] transition-colors hover:border-[#F28AB9]/45 hover:text-[#F28AB9]"
                    >
                      {showPreview ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Hide Preview
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Preview CV
                        </>
                      )}
                    </button>

                    <a
                      href={cv.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-[#B6AFC5] transition-colors hover:border-[#F28AB9]/45 hover:text-[#F7F5F9]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Tab
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-dashed border-white/15 px-3 py-1.5 text-xs text-[#837B95] transition-colors hover:border-[#F28AB9]/40 hover:text-[#F28AB9]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    Replace PDF File
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    aria-label="Upload replacement CV PDF"
                  />
                </div>
              </div>
            </div>
          </div>

          {showPreview && (
            <div className="relative mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#0C0B10]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-[#B6AFC5]">
                <span className="font-mono">{cv.fileName}</span>
                <a
                  href={cv.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F28AB9] hover:underline"
                >
                  Open full screen
                </a>
              </div>
              <iframe
                src={cv.fileUrl}
                title="Siwar Ghammem Curriculum Vitae PDF"
                className="h-[620px] w-full bg-[#1B1825]"
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
