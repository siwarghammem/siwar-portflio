import { useState, useMemo } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import {
  generateStandaloneHtml,
  STANDALONE_CSS,
  STANDALONE_JS,
} from '../utils/generateStandalone';

interface CodeExportModalProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
}

type FileTab = 'html' | 'css' | 'js';

export default function CodeExportModal({ open, data, onClose }: CodeExportModalProps) {
  const [tab, setTab] = useState<FileTab>('html');
  const [copied, setCopied] = useState(false);

  const htmlCode = useMemo(() => generateStandaloneHtml(data), [data]);

  if (!open) return null;

  const files: Record<FileTab, { name: string; content: string; mime: string }> = {
    html: { name: 'index.html', content: htmlCode, mime: 'text/html' },
    css: { name: 'style.css', content: STANDALONE_CSS, mime: 'text/css' },
    js: { name: 'script.js', content: STANDALONE_JS, mime: 'application/javascript' },
  };

  const activeFile = files[tab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const handleDownload = (file: { name: string; content: string; mime: string }) => {
    const blob = new Blob([file.content], { type: file.mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Separated HTML CSS JS Source Files"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#14121B]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-[#F7F5F9]">
              Standalone HTML, CSS &amp; JavaScript
            </h2>
            <p className="text-xs text-[#837B95]">
              Clean separated files ready for GitHub Pages deployment.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close code export"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#B6AFC5] hover:border-[#F28AB9]/40 hover:text-[#F7F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-3">
          <div className="inline-flex gap-1 rounded-xl border border-white/10 bg-[#0C0B10] p-1">
            {(['html', 'css', 'js'] as FileTab[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  tab === key
                    ? 'bg-[#F28AB9] text-[#0C0B10]'
                    : 'text-[#B6AFC5] hover:text-[#F7F5F9]'
                }`}
              >
                {files[key].name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#F7F5F9] hover:border-[#F28AB9]/40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#F28AB9]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy {activeFile.name}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleDownload(activeFile)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F28AB9] px-3.5 py-1.5 text-xs font-semibold text-[#0C0B10] hover:bg-[#F9B8D5]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download {activeFile.name}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#0C0B10] p-5">
          <pre className="font-mono text-xs leading-relaxed text-[#B6AFC5]">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
