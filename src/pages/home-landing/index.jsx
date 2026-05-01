import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from '../case-prediction-results/home-landing/components/HeroSection';
import FeatureCards from '../case-prediction-results/home-landing/components/FeatureCards';
import CostEstimateSection from '../case-prediction-results/home-landing/components/CostEstimateSection';
import TestimonialsSection from '../case-prediction-results/home-landing/components/TestimonialsSection';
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
