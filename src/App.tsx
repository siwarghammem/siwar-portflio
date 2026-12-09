import { useState } from 'react';
import { Pencil, Code2, ArrowUp } from 'lucide-react';
import {
  loadPortfolioData,
  savePortfolioData,
  resetPortfolioData,
  type PortfolioData,
} from './data/portfolioData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CredentialsSection from './components/CredentialsSection';
import CvSection from './components/CvSection';
import ContactSection from './components/ContactSection';
import EditPortfolioDrawer from './components/EditPortfolioDrawer';
import CodeExportModal from './components/CodeExportModal';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [editorOpen, setEditorOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const handleSaveData = (updated: PortfolioData) => {
    setData(updated);
    savePortfolioData(updated);
  };

  const handleResetData = () => {
    const fresh = resetPortfolioData();
    setData(fresh);
  };

  const handleUpdateCvFile = (fileUrl: string, fileName: string) => {
    const updated: PortfolioData = {
      ...data,
      cv: {
        ...data.cv,
        fileUrl,
        fileName,
      },
    };
    handleSaveData(updated);
  };

  return (
    <div className="min-h-screen bg-[#0C0B10] text-[#F7F5F9]">
      <Navbar name={data.home.name} />

      <main>
        <HeroSection home={data.home} />
        <AboutSection about={data.about} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection
          projects={data.projects}
          onEditProjectClick={() => setEditorOpen(true)}
        />
        <CredentialsSection
          education={data.education}
          certifications={data.certifications}
          leadership={data.leadership}
        />
        <CvSection cv={data.cv} onUpdateCvFile={handleUpdateCvFile} />
        <ContactSection contact={data.contact} />
      </main>

      <footer className="border-t border-white/10 bg-[#0C0B10] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div className="text-xs text-[#837B95]">
            &copy; {new Date().getFullYear()} {data.home.name} · Business Computing (Group G3), ESSECT Tunisia
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#B6AFC5] transition-colors hover:border-[#F28AB9]/40 hover:text-[#F28AB9]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Content
            </button>

            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#B6AFC5] transition-colors hover:border-[#F28AB9]/40 hover:text-[#F28AB9]"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              HTML / CSS / JS
            </button>

            <a
              href="#home"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#F28AB9] hover:underline"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <EditPortfolioDrawer
        open={editorOpen}
        data={data}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveData}
        onReset={handleResetData}
      />

      <CodeExportModal
        open={exportOpen}
        data={data}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
