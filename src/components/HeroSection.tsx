'use client';

import { Target, Users, Code, Rocket, Tag } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export default function HeroSection() {
  const learningGoals = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Master Modern Development Tools",
      description: "Learn VSCode, Git, and Vite + Tailwind setup"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Build with Tailwind CSS",
      description: "Create responsive designs with utility-first CSS"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "React Component Architecture",
      description: "Understand JSX and component-based development"
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Deploy Your First Project",
      description: "Push your profile card page to GitHub"
    }
  ];

  const topicTags = [
    { name: "Tailwind", color: "bg-purple-100 text-purple-800 border-purple-200" },
    { name: "React", color: "bg-purple-100 text-purple-800 border-purple-200" },
    { name: "Git", color: "bg-purple-100 text-purple-800 border-purple-200" },
    { name: "CMS", color: "bg-purple-100 text-purple-800 border-purple-200" },
    { name: "Basic", color: "bg-purple-100 text-purple-800 border-purple-200" }
  ];

  return (
    <section id="overview" className="relative bg-white py-16 lg:py-24">
      {/* Dotted Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, #a855f7 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle, #7c3aed 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          backgroundPosition: '20px 20px'
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 leading-[0.9]">
              <span className="block bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                Frontend
              </span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Development
              </span>
              <span className="block text-slate-800 font-light text-3xl md:text-4xl lg:text-5xl mt-4 tracking-wide">
                Mastery Course
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed text-slate-600 font-medium">
             Master React, Tailwind CSS, and modern development workflows through hands-on learning and professional best practices.
           </p>
          
          {/* Topic Tags Section */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-6 text-slate-800 tracking-wide">
               What You&apos;ll Master
             </h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
              {topicTags.map((tag, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="px-4 py-2 text-sm font-medium bg-white/80 backdrop-blur-sm text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 shadow-sm rounded-full"
                >
                  {tag.name}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 rounded-full min-w-[200px]">
              Start Learning
            </Button>
            <Button variant="outline" size="lg" className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-full min-w-[200px]">
              View Curriculum
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {learningGoals.map((goal, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200 hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-2xl flex items-center justify-center shadow-sm">
                <div className="text-slate-600">
                  {goal.icon}
                </div>
              </div>
              <h4 className="font-bold mb-3 text-slate-800 text-lg">
                {goal.title}
              </h4>
              <p className="text-slate-600 leading-relaxed">{goal.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-12 border-t border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
              <span className="text-lg font-semibold text-slate-700">4 Hours</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
              <span className="text-lg font-semibold text-slate-700">Hands-on Learning</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
              <span className="text-lg font-semibold text-slate-700">Real Projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}