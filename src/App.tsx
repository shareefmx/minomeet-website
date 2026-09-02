import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { InteractiveNodeGraph } from './components/motion-graph/InteractiveNodeGraph';
import { ProblemSolution } from './components/editorial/ProblemSolution';
import { TwoBrains } from './components/editorial/TwoBrains';
import { MinomeetStudio } from './components/simulator/MinomeetStudio';
import { EndToEndArchitecture } from './components/architecture/EndToEndArchitecture';
import { ComparisonTable } from './components/comparison/ComparisonTable';
import { StartWithTracer } from './components/quickstart/StartWithTracer';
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
    <div className="min-h-screen bg-paper text-ink flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Sticky Glassmorphic Navbar */}
      <Navbar
        onOpenVideo={() => setIsVideoModalOpen(true)}
        onOpenQuickstart={() => scrollToSection('quickstart')}
        onOpenStarModal={() => setIsStarModalOpen(true)}
      />

      {/* Main Flow */}
      <main className="flex-1">
        
        {/* 1. Hero Section */}
        <Hero
          onOpenVideo={() => setIsVideoModalOpen(true)}
          onExploreDemo={() => scrollToSection('interactive-graph')}
          onOpenQuickstart={() => scrollToSection('quickstart')}
        />

        {/* 2. GraphSight Signature Interactive Node Graph Studio */}
        <InteractiveNodeGraph
          onOpenVideoModal={() => setIsVideoModalOpen(true)}
        />

        {/* 3. The Problem & The Solution Editorial Split Cards */}
        <ProblemSolution />

        {/* 4. The Two Brains (Acoustic Transcriber + Executive Synthesizer) */}
        <TwoBrains />

        {/* 5. Interactive Minomeet Studio Workspace */}
        <MinomeetStudio />

        {/* 6. End-to-End System Architecture */}
        <EndToEndArchitecture />

        {/* 7. Competitive Benchmark & Comparison Table */}
        <ComparisonTable />

        {/* 8. 3-Step Quickstart: Start with the CLI */}
        <StartWithTracer />

        {/* 9. Bottom Call to Action */}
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

      {/* Embedded YouTube Video Player Modal */}
      <VideoPlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />

      {/* GitHub Star & Sponsor Modal */}
      <StarModal
        isOpen={isStarModalOpen}
        onClose={() => setIsStarModalOpen(false)}
      />

    </div>
  );
}

export default App;
