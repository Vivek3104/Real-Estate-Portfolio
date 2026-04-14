'use client';

import BuildingCanvas from '@/components/BuildingCanvas';
import ScrollytellingSection from '@/components/ScrollytellingSection';
import Navbar from '@/components/Navbar';
import InquiryPanel from '@/components/InquiryPanel';

// Platform Sections
import UIAbout from '@/components/UIAbout'; // Section 1
import SectionStats from '@/components/lamarine/SectionStats'; // Section 2
import SectionCollection from '@/components/lamarine/SectionCollection'; // Section 3
import SectionVision from '@/components/lamarine/SectionVision'; // Section 4
import SectionPhilosophy from '@/components/lamarine/SectionPhilosophy'; // Section 5
import SectionAmenities from '@/components/lamarine/SectionAmenities'; // Section 6
import SectionFAQ from '@/components/lamarine/SectionFAQ'; // Section 7
import SectionContact from '@/components/lamarine/SectionContact'; // Section 8
import SectionFooter from '@/components/lamarine/SectionFooter'; // Section 9

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-deep)', color: '#fff', position: 'relative' }}>
      <Navbar />

      {/* ── HERO SCROLLYTELLING STAGE ───────────────────────────── */}
      {/* Explicit style object to avoid dependency on global utilities for core layout */}
      <section style={{ height: '400vh', position: 'relative', display: 'block', overflow: 'visible' }}>
        <BuildingCanvas frameCount={121} stageHeight="400vh" />

        {/* Content Layer (Sequential Blocks) */}
        <div style={{ position: 'relative', zIndex: 50, marginTop: '100vh', pointerEvents: 'none' }}>
          <ScrollytellingSection
            beat="GROUNDWORK"
            title="THE FOUNDATION"
            description="Our process begins at the intersection of raw land and digital precision."
            alignment="left"
          />
          <ScrollytellingSection
            beat="VERTICALITY"
            title="ASCENDING BOUNDARIES"
            description="Structural integrity meets aesthetic weightlessness in every floor."
            alignment="right"
          />
        </div>
      </section>

      {/* ── FULL PLATFORM EXPANSION ───────────────────────────── */}
      {/* Using relative positioning to ensure it follows the 950vh hero correctly */}
      <div style={{ position: 'relative', zIndex: 60 }}>

        {/* Section 1: About Split (Refined) */}
        <UIAbout />

        {/* Section 2: Animated Stats (Counting Up) */}
        <SectionStats />

        {/* Section 3: Property Collection Hero Triptych */}
        <SectionCollection />

        {/* Section 4: Beliefs Banner (Half-Half) */}
        <SectionVision />

        {/* Section 5: Experience Pillars (Frosted Cards) */}
        <SectionPhilosophy />

        {/* Section 6: Wellness Amenities (Overlapping Images) */}
        <SectionAmenities />

        {/* Section 7: FAQ Minimal Accordion */}
        <SectionFAQ />

        {/* Section 8: Lead Capture (Split Form) */}
        <SectionContact />

        {/* Section 9: Wordmark Footer */}
        <SectionFooter />

      </div>

      <InquiryPanel />
    </main>
  );
}
