'use client';

import { BookOpen, Github, ExternalLink, Heart } from 'lucide-react';
import { Button } from './ui/button';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Assignment Reminders */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <BookOpen className="w-6 h-6 mr-3 text-blue-400" />
              Assignment Reminders
            </h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Complete your profile card by end of session</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Push all code to your GitHub repository</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Submit repository link for review</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Test responsive design on mobile</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <div className="space-y-4">
              <a 
                href="#overview" 
                className="block text-gray-300 hover:text-white transition-colors duration-200"
              >
                Session Overview
              </a>
              <a 
                href="#schedule" 
                className="block text-gray-300 hover:text-white transition-colors duration-200"
              >
                4-Hour Schedule
              </a>
              <a 
                href="#assignments" 
                className="block text-gray-300 hover:text-white transition-colors duration-200"
              >
                Expected Outcomes
              </a>
              <div className="pt-4">
                <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
                  <Github className="w-4 h-4 mr-2" />
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    GitHub Repository Template
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Resources & Credits */}
          <div>
            <h3 className="text-xl font-bold mb-6">Resources & Credits</h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <h4 className="font-semibold text-white mb-2">Technologies Used</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Next.js 15 with App Router</li>
                  <li>• Tailwind CSS 4</li>
                  <li>• shadcn/ui Components</li>
                  <li>• Lucide React Icons</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-2">Helpful Links</h4>
                <div className="space-y-2">
                  <a 
                    href="https://tailwindcss.com/docs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-sm hover:text-white transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Tailwind CSS Docs
                  </a>
                  <a 
                    href="https://react.dev" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-sm hover:text-white transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    React Documentation
                  </a>
                  <a 
                    href="https://ui.shadcn.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-sm hover:text-white transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    shadcn/ui Components
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 text-gray-400 mb-4 md:mb-0">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>for frontend learning</span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 Frontend Lesson Plan. Ready to build amazing things!
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}