'use client';

import Navigation from '../components/Navigation';
import ProgressIndicator from '../components/ProgressIndicator';
import HeroSection from '../components/HeroSection';
import LearningInterface from '../components/LearningInterface';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ProgressIndicator />
      
      <HeroSection />
      <LearningInterface />
      <Footer />
    </div>
  );
}