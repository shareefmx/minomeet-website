import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { MotionGraphStudio } from './components/motion-graph/MotionGraphStudio';
import { MinomeetSimulator } from './components/simulator/MinomeetSimulator';
import { FeaturesBento } from './components/features/FeaturesBento';
import { AudioPipeline } from './components/features/AudioPipeline';
import { AiProvidersGrid } from './components/features/AiProvidersGrid';
import { ComparisonTable } from './components/comparison/ComparisonTable';
import { SystemArchitecture } from './components/architecture/SystemArchitecture';
import { QuickstartGuide } from './components/quickstart/QuickstartGuide';
import { Testimonials } from './components/testimonials/Testimonials';
import { FaqSection } from './components/faq/FaqSection';
import { BottomCta } from './components/cta/BottomCta';
import { Footer } from './components/layout/Footer';
import { VideoPlayerModal } from './components/motion-graph/VideoPlayerModal';
import { StarModal } from './components/layout/StarModal';

export function App() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isStarModalOpen, setIsStarModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col selection:bg-brand-500/30 selection:text-brand-200">
      
      {/* Sticky Glassmorphic Header */}
      <Navbar
        onOpenVideo={() => setIsVideoModalOpen(true)}
        onOpenQuickstart={() => scrollToSection('quickstart')}
        onOpenStarModal={() => setIsStarModalOpen(true)}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        
        {/* 1. Hero Section */}
        <Hero
          onOpenVideo={() => setIsVideoModalOpen(true)}
          onExploreDemo={() => scrollToSection('live-simulator')}
          onOpenQuickstart={() => scrollToSection('quickstart')}
        />

        {/* 2. Interactive Motion Graph & Video Analysis Studio */}
        <MotionGraphStudio
          onOpenVideoModal={() => setIsVideoModalOpen(true)}
        />

        {/* 3. Live In-Browser Minomeet App Simulator */}
        <MinomeetSimulator />

        {/* 4. Core Features Bento Grid */}
        <FeaturesBento />

        {/* 5. Dual Audio Pipeline & Whisper Deep-Dive */}
        <AudioPipeline />

        {/* 6. Multi-Model AI Orchestration Engine */}
        <AiProvidersGrid />

        {/* 7. Comparison Matrix (vs. Otter, Fireflies, Granola, Fathom) */}
        <ComparisonTable />

        {/* 8. 4-Layer Engineering Architecture */}
        <SystemArchitecture />

        {/* 9. Developer Quickstart Guide (CLI, Docker, Node) */}
        <QuickstartGuide />

        {/* 10. Testimonials & Community Reviews */}
        <Testimonials />

        {/* 11. FAQ Accordion */}
        <FaqSection />

        {/* 12. Bottom Call to Action */}
        <BottomCta
          onOpenVideo={() => setIsVideoModalOpen(true)}
          onOpenQuickstart={() => scrollToSection('quickstart')}
          onOpenStarModal={() => setIsStarModalOpen(true)}
        />

      </main>

      {/* Footer */}
      <Footer
        onOpenVideo={() => setIsVideoModalOpen(true)}
        onOpenStarModal={() => setIsStarModalOpen(true)}
      />

      {/* YouTube Video Player Modal */}
      <VideoPlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />

      {/* Star / Sponsor Modal */}
      <StarModal
        isOpen={isStarModalOpen}
        onClose={() => setIsStarModalOpen(false)}
      />

    </div>
  );
}

export default App;
