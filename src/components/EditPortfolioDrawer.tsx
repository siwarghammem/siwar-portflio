import { useState } from 'react';
import { X, RotateCcw, Save, Upload } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface EditPortfolioDrawerProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onSave: (updated: PortfolioData) => void;
  onReset: () => void;
}

type EditorTab = 'home' | 'about' | 'skills' | 'projects' | 'credentials' | 'contact';

export default function EditPortfolioDrawer({
  open,
  data,
  onClose,
  onSave,
  onReset,
}: EditPortfolioDrawerProps) {
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [activeTab, setActiveTab] = useState<EditorTab>('home');
  const [savedFeedback, setSavedFeedback] = useState(false);

  if (!open) return null;

  const handleSave = () => {
    onSave(draft);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2000);
  };

  const handleProjectScreenshotUpload = (
    projectIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const nextProjects = [...draft.projects];
        nextProjects[projectIndex] = {
          ...nextProjects[projectIndex],
          screenshotUrl: reader.result,
        };
        setDraft({ ...draft, projects: nextProjects });
      }
    };
    reader.readAsDataURL(file);
  };

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'credentials', label: 'Education & CV' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit Portfolio Content"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-[#14121B]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-[#F7F5F9]">Customize Portfolio</h2>
            <p className="text-xs text-[#837B95]">
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#B6AFC5] hover:border-[#F28AB9]/40 hover:text-[#F7F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-white/10 px-6 py-2.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#F28AB9] text-[#0C0B10]'
                  : 'text-[#B6AFC5] hover:bg-white/5 hover:text-[#F7F5F9]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {activeTab === 'home' && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">Name</label>
                <input
                  type="text"
                  value={draft.home.name}
                  onChange={(e) =>
                    setDraft({ ...draft, home: { ...draft.home, name: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">Title</label>
                <input
                  type="text"
                  value={draft.home.title}
                  onChange={(e) =>
                    setDraft({ ...draft, home: { ...draft.home, title: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">Headline</label>
                <input
                  type="text"
                  value={draft.home.headline}
                  onChange={(e) =>
                    setDraft({ ...draft, home: { ...draft.home, headline: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  Introduction
                </label>
                <textarea
                  rows={4}
                  value={draft.home.intro}
                  onChange={(e) =>
                    setDraft({ ...draft, home: { ...draft.home, intro: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">Location</label>
                <input
                  type="text"
                  value={draft.home.location}
                  onChange={(e) =>
                    setDraft({ ...draft, home: { ...draft.home, location: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
            </>
          )}

          {activeTab === 'about' && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  Section Heading
                </label>
                <input
                  type="text"
                  value={draft.about.heading}
                  onChange={(e) =>
                    setDraft({ ...draft, about: { ...draft.about, heading: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              {draft.about.paragraphs.map((para, idx) => (
                <div key={idx}>
                  <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                    Paragraph {idx + 1}
                  </label>
                  <textarea
                    rows={4}
                    value={para}
                    onChange={(e) => {
                      const next = [...draft.about.paragraphs];
                      next[idx] = e.target.value;
                      setDraft({ ...draft, about: { ...draft.about, paragraphs: next } });
                    }}
                    className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                  />
                </div>
              ))}
            </>
          )}

          {activeTab === 'skills' && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  Technical Skills (comma-separated)
                </label>
                <textarea
                  rows={3}
                  value={draft.skills.technical.join(', ')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      skills: {
                        ...draft.skills,
                        technical: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  Soft Skills (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={draft.skills.soft.join(', ')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      skills: {
                        ...draft.skills,
                        soft: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  Interests (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={draft.skills.interests.join(', ')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      skills: {
                        ...draft.skills,
                        interests: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
            </>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              {draft.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="space-y-3 rounded-xl border border-white/10 bg-[#0C0B10]/70 p-4"
                >
                  <div className="text-sm font-semibold text-[#F28AB9]">{proj.title}</div>
                  <div>
                    <label className="mb-1 block text-xs text-[#B6AFC5]">Title</label>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="w-full rounded-lg border border-white/10 bg-[#14121B] px-3 py-1.5 text-sm text-[#F7F5F9]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#B6AFC5]">GitHub URL</label>
                    <input
                      type="url"
                      value={proj.githubUrl}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...next[idx], githubUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="w-full rounded-lg border border-white/10 bg-[#14121B] px-3 py-1.5 text-sm text-[#F7F5F9]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#B6AFC5]">Description</label>
                    <textarea
                      rows={3}
                      value={proj.description}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...next[idx], description: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="w-full rounded-lg border border-white/10 bg-[#14121B] px-3 py-1.5 text-sm text-[#F7F5F9]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#F7F5F9] hover:border-[#F28AB9]/50 hover:text-[#F28AB9]">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      Upload Screenshot
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleProjectScreenshotUpload(idx, e)}
                        className="hidden"
                      />
                    </label>
                    {proj.screenshotUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...draft.projects];
                          next[idx] = { ...next[idx], screenshotUrl: '' };
                          setDraft({ ...draft, projects: next });
                        }}
                        className="text-xs text-[#837B95] hover:text-[#F28AB9]"
                      >
                        Remove screenshot
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  CV Section Title
                </label>
                <input
                  type="text"
                  value={draft.cv.title}
                  onChange={(e) =>
                    setDraft({ ...draft, cv: { ...draft.cv, title: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  CV Download File Name
                </label>
                <input
                  type="text"
                  value={draft.cv.fileName}
                  onChange={(e) =>
                    setDraft({ ...draft, cv: { ...draft.cv, fileName: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  Primary Education Degree
                </label>
                <input
                  type="text"
                  value={draft.education[0]?.degree ?? ''}
                  onChange={(e) => {
                    const next = [...draft.education];
                    if (next[0]) {
                      next[0] = { ...next[0], degree: e.target.value };
                      setDraft({ ...draft, education: next });
                    }
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">Email</label>
                <input
                  type="email"
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft({ ...draft, contact: { ...draft.contact, email: e.target.value } })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={draft.contact.linkedinUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, linkedinUrl: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B6AFC5]">
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={draft.contact.githubUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, githubUrl: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0C0B10] px-3.5 py-2 text-sm text-[#F7F5F9]"
                />
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-[#B6AFC5] hover:border-white/25 hover:text-[#F7F5F9]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Default
          </button>

          <div className="flex items-center gap-3">
            {savedFeedback && (
              <span className="text-xs text-[#F28AB9]">Saved</span>
            )}
            <button
              type="button"
              onClick={handleSave}
              className="btn-pink-glow inline-flex items-center gap-2 rounded-xl bg-[#F28AB9] px-4 py-2 text-xs font-semibold text-[#0C0B10] hover:bg-[#F9B8D5]"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
