import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/home/Hero';
import { SocialProof } from '../components/home/SocialProof';
import { CRMModules } from '../components/home/CRMModules';
import { Features } from '../components/home/Features';
import { Solutions } from '../components/home/Solutions';
import { ProductTour } from '../components/home/ProductTour';
import { SalesComparison } from '../components/home/SalesComparison';
import { SalesCalculator } from '../components/home/SalesCalculator';
import { Stats } from '../components/home/Stats';
import { Pricing } from '../components/home/Pricing';
import { Testimonials } from '../components/home/Testimonials';
import { FAQ } from '../components/home/FAQ';
import { CTASection } from '../components/home/CTASection';
import { Footer } from '../components/layout/Footer';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F3F8FF] text-[#0F172A] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <CRMModules />
        <Features />
        <Solutions />
        <ProductTour />
        <SalesComparison />
        <SalesCalculator />
        <Stats />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};
