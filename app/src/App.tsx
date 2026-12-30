import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolio } from '@/data/portfolio';
import type { Project } from '@/data/types';
import { useCommandShortcut } from '@/hooks/useCommandShortcut';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { GrainOverlay } from '@/components/layout/GrainOverlay';
import { NebulaBackground } from '@/components/layout/NebulaBackground';
import { Navbar } from '@/components/layout/Navbar';
import { SectionDivider } from '@/components/layout/SectionDivider';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { ProjectDrawer } from '@/components/drawers/ProjectDrawer';
import { RecruiterQuickView } from '@/components/drawers/RecruiterQuickView';
import { AskJMModal } from '@/components/ai/AskJMModal';

export default function App() {
  const activeSection = useScrollSpy();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAskJMOpen, setIsAskJMOpen] = useState(false);
  const [askJMInitialPrompt, setAskJMInitialPrompt] = useState<string | undefined>(undefined);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const handleOpenAskJM = useCallback((initialPrompt?: string) => {
    setIsQuickViewOpen(false);
    setSelectedProject(null);
    setAskJMInitialPrompt(initialPrompt);
    setIsAskJMOpen(true);
  }, []);

  const handleCloseAskJM = useCallback(() => {
    setIsAskJMOpen(false);
    setAskJMInitialPrompt(undefined);
  }, []);

  const handleOpenQuickView = useCallback(() => {
    setIsAskJMOpen(false);
    setAskJMInitialPrompt(undefined);
    setSelectedProject(null);
    setIsQuickViewOpen(true);
  }, []);

  const handleCloseQuickView = useCallback(() => {
    setIsQuickViewOpen(false);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleSelectProjectById = useCallback((id: string) => {
    const project = portfolio.projects.find((item) => item.id === id);
    if (!project) return;
    setIsAskJMOpen(false);
    setAskJMInitialPrompt(undefined);
    setIsQuickViewOpen(false);
    setSelectedProject(project);
  }, []);

  const handleEscape = useCallback(() => {
    if (isAskJMOpen) {
      handleCloseAskJM();
      return;
    }
    if (isQuickViewOpen) {
      handleCloseQuickView();
      return;
    }
    if (selectedProject) {
      handleCloseProject();
    }
  }, [
    isAskJMOpen,
    isQuickViewOpen,
    selectedProject,
    handleCloseAskJM,
    handleCloseQuickView,
    handleCloseProject,
  ]);

  useCommandShortcut({
    onOpen: () => handleOpenAskJM(),
    onEscape: handleEscape,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg-dark text-text-dark-primary">
        <NebulaBackground />
        <GrainOverlay />
        <Navbar
          activeSection={activeSection}
          onOpenAskJM={handleOpenAskJM}
          onOpenQuickView={handleOpenQuickView}
        />

        <main className="relative z-10">
          <HeroSection onOpenAskJM={handleOpenAskJM} />
          <WorkSection onSelectProject={setSelectedProject} />
          <SectionDivider from="dark" to="paper" />
          <AboutSection />
          <SectionDivider from="paper" to="dark" />
          <AchievementsSection />
          <SectionDivider from="dark" to="paper" />
        </main>

        <Footer />

        <ProjectDrawer project={selectedProject} onClose={handleCloseProject} />
        <AskJMModal
          isOpen={isAskJMOpen}
          initialPrompt={askJMInitialPrompt}
          onClose={handleCloseAskJM}
          onSelectProjectById={handleSelectProjectById}
        />
        <RecruiterQuickView
          isOpen={isQuickViewOpen}
          onClose={handleCloseQuickView}
          onSelectProjectById={handleSelectProjectById}
        />
      </div>
    </MotionConfig>
  );
}
