'use client';

import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  const scrollToNext = () => {
    document.getElementById('hour1')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-white">
      {/* Dotted background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #a855f7 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px'
        }}></div>
      </div>
      
      {/* Additional dotted overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #7c3aed 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          backgroundPosition: '20px 20px'
        }}></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl">
        {/* Minimalist badge */}
        <div className="inline-flex items-center px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium mb-8 border border-purple-100">
          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
          Session 1 • 4 Hours
        </div>
        
        {/* Bold title with Poppins font */}
        <h1 className="font-poppins font-black sm:text-6xl md:text-9xl leading-[0.85] tracking-tight bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 bg-clip-text text-transparent mb-8">
          CODE AND 
          <br />
          <span className="text-purple-900">BUILDS</span>
        </h1>
        
        {/* Clean description */}
        <p className="font-inter text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-12">
          Master modern frontend development with React, Vite, and Tailwind CSS. 
          Build your first professional homepage from scratch.
        </p>
        
        {/* Minimalist CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" 
            onClick={scrollToNext}
          >
            Start Learning
            <ArrowUpRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
    