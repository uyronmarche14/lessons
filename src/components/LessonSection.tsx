
'use client';

import { Clock, BookOpen, Code, Users, Rocket, CheckCircle, Github, Palette, Settings, Target, Layers, BarChart3, Wrench } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface LessonCardProps {
  hour: number;
  title: string;
  topic: string;
  category: 'Setup' | 'Tailwind' | 'React' | 'Project';
  duration: string;
  difficulty: 'Beginner' | 'Intermediate';
  method: string;
  activity: string;
  keyTopics: string[];
  assignments: string[];
  tools: string[];
  icon: React.ReactNode;
  color: string;
  categoryColor: string;
}

function LessonCard({ 
  hour, 
  title, 
  topic, 
  category, 
  duration, 
  difficulty, 
  method, 
  activity, 
  keyTopics, 
  assignments, 
  tools, 
  icon, 
  color, 
  categoryColor 
}: LessonCardProps) {
  const getDifficultyColor = (level: string) => {
    return level === 'Beginner' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-orange-100 text-orange-700 border-orange-200';
  };

  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-l-4 border-l-purple-200 bg-gradient-to-br from-white to-purple-50/30">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${color} shadow-md`}>
            {icon}
          </div>
          <div className="flex flex-col items-end space-y-1">
            <Badge variant="outline" className="text-xs font-medium border-purple-200 text-purple-700">
              <Clock className="w-3 h-3 mr-1" />
              {duration}
            </Badge>
            <Badge className={`text-xs ${getDifficultyColor(difficulty)}`}>
              {difficulty}
            </Badge>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-lg font-bold text-gray-900">{title}</CardTitle>
          <Badge className={`text-xs font-medium ${categoryColor}`}>
            {category}
          </Badge>
        </div>
        <CardDescription className="text-sm text-gray-600 leading-relaxed">{topic}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4 pt-0">
        {/* Key Topics */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2 flex items-center text-sm">
            <Target className="w-4 h-4 mr-2 text-purple-600" />
            Key Topics
          </h4>
          <div className="flex flex-wrap gap-1">
            {keyTopics.map((topic, index) => (
              <Badge key={index} variant="secondary" className="text-xs bg-purple-100 text-purple-700 hover:bg-purple-200">
                {topic}
              </Badge>
            ))}
          </div>
        </div>

        {/* Method & Activity */}
        <div className="grid grid-cols-1 gap-3">
          <div>
            <h4 className="font-semibold text-gray-900 mb-1 flex items-center text-sm">
              <Users className="w-4 h-4 mr-2 text-purple-600" />
              Method
            </h4>
            <p className="text-gray-600 text-sm">{method}</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-1 flex items-center text-sm">
              <Code className="w-4 h-4 mr-2 text-purple-600" />
              Activity
            </h4>
            <p className="text-gray-600 text-sm">{activity}</p>
          </div>
        </div>

        {/* Tools */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2 flex items-center text-sm">
            <Settings className="w-4 h-4 mr-2 text-purple-600" />
            Tools & Technologies
          </h4>
          <div className="flex flex-wrap gap-1">
            {tools.map((tool, index) => (
              <Badge key={index} variant="outline" className="text-xs border-gray-300 text-gray-600">
                {tool}
              </Badge>
            ))}
          </div>
        </div>
        
        {/* Assignments */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2 flex items-center text-sm">
            <CheckCircle className="w-4 h-4 mr-2 text-purple-600" />
            Assignments ({assignments.length})
          </h4>
          <ul className="space-y-1.5">
            {assignments.map((assignment, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-600 text-xs leading-relaxed">{assignment}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export function Hour1Section() {
  return (
    <LessonCard
      hour={1}
      title="Project Setup & Hero Section"
      topic="Foundation setup for modern frontend development with essential tools and environment configuration"
      category="Setup"
      duration="Hour 1"
      difficulty="Beginner"
      method="Demo + Guided Setup"
      activity="Install Node.js, VSCode, Git; setup project structure and initialize development environment"
      keyTopics={["Environment Setup", "Git Basics", "Project Structure", "Development Tools"]}
      tools={["Node.js", "VSCode", "Git", "Vite", "Terminal"]}
      assignments={[
        "Create Hero & About section with semantic HTML",
        "Button showcase implementation with hover effects",
        "Profile card component with responsive design",
        "2-column layout design using CSS Grid/Flexbox"
      ]}
      icon={<Rocket className="w-6 h-6 text-white" />}
      color="bg-gradient-to-br from-blue-500 to-blue-600"
      categoryColor="bg-blue-100 text-blue-700 border-blue-200"
    />
  );
}

export function Hour2Section() {
  return (
    <LessonCard
      hour={2}
      title="Tailwind CSS Fundamentals"
      topic="Master utility-first CSS framework for rapid UI development and responsive design patterns"
      category="Tailwind"
      duration="Hour 2"
      difficulty="Beginner"
      method="Lecture + Code-along"
      activity="Style App.jsx with Tailwind utilities, explore responsive design and component styling"
      keyTopics={["Utility Classes", "Responsive Design", "Color System", "Spacing & Typography"]}
      tools={["Tailwind CSS", "PostCSS", "Autoprefixer", "VS Code Extensions"]}
      assignments={[
        "Push hero section to GitHub with proper commit messages",
        "Apply Tailwind styling to all existing components",
        "Implement responsive design patterns for mobile-first approach",
        "Create utility-first CSS layouts with Flexbox and Grid"
      ]}
      icon={<Palette className="w-6 h-6 text-white" />}
      color="bg-gradient-to-br from-emerald-500 to-emerald-600"
      categoryColor="bg-emerald-100 text-emerald-700 border-emerald-200"
    />
  );
}

export function Hour3Section() {
  return (
    <LessonCard
      hour={3}
      title="React Components & JSX"
      topic="Build reusable React components with modern JSX patterns and component architecture principles"
      category="React"
      duration="Hour 3"
      difficulty="Intermediate"
      method="Code-along + Hands-on Practice"
      activity="Create modular Header, Footer, and Card components with props and state management"
      keyTopics={["JSX Syntax", "Component Props", "State Management", "Event Handling"]}
      tools={["React", "JSX", "ES6+", "Component DevTools"]}
      assignments={[
        "Build reusable Header component with navigation props",
        "Create Footer with dynamic navigation and social links",
        "Develop Card component library with multiple variants",
        "Push updated components to GitHub with documentation"
      ]}
      icon={<Layers className="w-6 h-6 text-white" />}
      color="bg-gradient-to-br from-purple-500 to-purple-600"
      categoryColor="bg-purple-100 text-purple-700 border-purple-200"
    />
  );
}

export function Hour4Section() {
  return (
    <LessonCard
      hour={4}
      title="Mini Project: Profile Card Page"
      topic="Integrate all learned concepts into a complete, portfolio-ready project with deployment"
      category="Project"
      duration="Hour 4"
      difficulty="Intermediate"
      method="Guided Project + Independent Work"
      activity="Build complete profile card page combining React components, Tailwind styling, and Git workflow"
      keyTopics={["Project Integration", "Component Composition", "Responsive Layout", "Git Workflow"]}
      tools={["React", "Tailwind CSS", "Git", "GitHub", "Deployment Platform"]}
      assignments={[
        "Design personal profile card with custom styling and animations",
        "Implement interactive features like hover effects and transitions",
        "Add responsive styling for mobile, tablet, and desktop views",
        "Finalize project and submit repository link with live demo"
      ]}
      icon={<BookOpen className="w-6 h-6 text-white" />}
      color="bg-gradient-to-br from-orange-500 to-orange-600"
      categoryColor="bg-orange-100 text-orange-700 border-orange-200"
    />
  );
}

export function ScheduleSection() {
  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            4-Hour Learning Schedule
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each hour builds upon the previous, taking you from setup to deployment. 
            Follow along with hands-on activities and complete assignments to reinforce your learning.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Hour1Section />
          <Hour2Section />
          <Hour3Section />
          <Hour4Section />
        </div>
      </div>
    </section>
  );
}

export function OutcomesSection() {
  return (
    <section id="assignments" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Expected Outcomes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
             By the end of this session, you&apos;ll have built and deployed your first React application.
           </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="w-6 h-6 mr-3 text-green-600" />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Modern development environment setup</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Tailwind CSS utility-first approach</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>React component architecture</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Git version control workflow</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Rocket className="w-6 h-6 mr-3 text-blue-600" />
                Deliverables
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Fully functional profile card page</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Responsive design implementation</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>GitHub repository with clean commits</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Portfolio-ready project showcase</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Github className="w-5 h-5 mr-2" />
            Submit Your Project
          </Button>
        </div>
      </div>
    </section>
  );
}
