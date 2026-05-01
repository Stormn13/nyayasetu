import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import CostEstimateSection from './components/CostEstimateSection';
import TestimonialsSection from './components/TestimonialsSection';
import TrustSignalBanner from '../../components/ui/TrustSignalBanner';

const HomeLanding = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="w-full">
        <HeroSection />
        <FeatureCards />
        <CostEstimateSection />
        <TestimonialsSection />
        <TrustSignalBanner variant="footer" />
      </main>
    </div>
  );
};

export default HomeLanding;