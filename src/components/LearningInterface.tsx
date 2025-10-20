'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Clock, Target, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { lessonStructure, LessonContent, LessonSection, getLessonById, getSectionById } from '../lessons';

type ViewMode = 'sections' | 'lessons' | 'lesson-detail';

export default function LearningInterface() {
  const [viewMode, setViewMode] = useState<ViewMode>('sections');
  const [currentSectionId, setCurrentSectionId] = useState<string>('');
  const [currentLessonId, setCurrentLessonId] = useState<string>('');
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [sectionProgress, setSectionProgress] = useState<Record<string, number>>({});

  // Calculate progress for each section
  const calculateSectionProgress = (sectionId: string): number => {
    const section = getSectionById(sectionId);
    if (!section || section.lessons.length === 0) return 0;
    
    const completedCount = section.lessons.filter(lesson => completedLessons.has(lesson.id)).length;
    return Math.round((completedCount / section.lessons.length) * 100);
  };

  // Calculate overall progress
  const calculateOverallProgress = (): number => {
    const totalLessons = lessonStructure.reduce((sum, section) => sum + section.lessons.length, 0);
    if (totalLessons === 0) return 0;
    return Math.round((completedLessons.size / totalLessons) * 100);
  };

  const markLessonComplete = (lessonId: string) => {
    setCompletedLessons(prev => new Set([...prev, lessonId]));
  };

  const goToSections = () => {
    setViewMode('sections');
    setCurrentSectionId('');
    setCurrentLessonId('');
  };

  const goToSection = (sectionId: string) => {
    setCurrentSectionId(sectionId);
    setViewMode('lessons');
    setCurrentLessonId('');
  };

  const goToLesson = (lessonId: string) => {
    setCurrentLessonId(lessonId);
    setViewMode('lesson-detail');
  };

  const goBackToLessons = () => {
    setViewMode('lessons');
    setCurrentLessonId('');
  };

  const currentSection = getSectionById(currentSectionId);
  const currentLesson = getLessonById(currentLessonId);

  return (
    <div className="min-h-screen bg-white relative">
      {/* Subtle Dotted Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, #f1f5f9 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 relative shadow-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="py-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-6">
                {viewMode !== 'sections' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={viewMode === 'lesson-detail' ? goBackToLessons : goToSections}
                    className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg px-3 py-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-medium">{viewMode === 'lesson-detail' ? 'Back to Lessons' : 'Back to Sections'}</span>
                  </Button>
                )}
                <div>
                  <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                    Frontend Development Workshop
                  </h1>
                  <p className="text-slate-600 text-base mt-2 font-medium">
                    {viewMode === 'sections' && 'Choose a learning section to begin your journey'}
                    {viewMode === 'lessons' && currentSection && `${currentSection.title} - Select a lesson to continue`}
                    {viewMode === 'lesson-detail' && currentLesson && currentLesson.title}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500 font-medium mb-1">Overall Progress</p>
                <p className="text-3xl font-black text-slate-900">
                  {calculateOverallProgress()}%
                </p>
              </div>
            </div>
            <Progress value={calculateOverallProgress()} className="h-3 bg-slate-100" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-12 relative">
        {viewMode === 'sections' && (
          <SectionsView 
            sections={lessonStructure}
            onSectionSelect={goToSection}
            calculateProgress={calculateSectionProgress}
          />
        )}
        
        {viewMode === 'lessons' && currentSection && (
          <LessonsView 
            section={currentSection}
            completedLessons={completedLessons}
            onLessonSelect={goToLesson}
          />
        )}
        
        {viewMode === 'lesson-detail' && currentLesson && currentSection && (
          <LessonDetailView 
            lesson={currentLesson}
            section={currentSection}
            isCompleted={completedLessons.has(currentLesson.id)}
            onMarkComplete={() => markLessonComplete(currentLesson.id)}
            onBack={goBackToLessons}
            onNavigateLesson={goToLesson}
          />
        )}
      </div>
    </div>
  );
}

// Sections Overview Component
function SectionsView({ 
  sections, 
  onSectionSelect, 
  calculateProgress 
}: {
  sections: LessonSection[];
  onSectionSelect: (sectionId: string) => void;
  calculateProgress: (sectionId: string) => number;
}) {
  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: 'bg-slate-900',
      purple: 'bg-slate-800',
      cyan: 'bg-slate-700',
      green: 'bg-slate-600',
    };
    return colorMap[color] || 'bg-slate-500';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
      {sections.map((section) => {
        const progress = calculateProgress(section.id);
        return (
          <Card 
            key={section.id} 
            className="cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-200 bg-white shadow-sm"
            onClick={() => onSectionSelect(section.id)}
          >
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 rounded-xl ${getColorClasses(section.color)} flex items-center justify-center text-white text-xl shadow-lg`}>
                  {section.icon}
                </div>
                {progress === 100 && (
                  <CheckCircle className="w-7 h-7 text-green-600" />
                )}
              </div>
              <CardTitle className="text-2xl text-slate-900 font-black tracking-tight">
                {section.title}
              </CardTitle>
              <CardDescription className="text-slate-600 text-base leading-relaxed">
                {section.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 font-medium">Progress</span>
                  <span className="font-bold text-slate-900">{progress}%</span>
                </div>
                <Progress value={progress} className="h-3 bg-slate-100" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium">{section.lessons.length} lessons</span>
                  <span className="text-slate-900 font-semibold">Click to start →</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

// Lessons List Component
function LessonsView({ 
  section, 
  completedLessons, 
  onLessonSelect 
}: {
  section: LessonSection;
  completedLessons: Set<string>;
  onLessonSelect: (lessonId: string) => void;
}) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-50 text-green-700 border-green-200';
      case 'intermediate': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'advanced': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-10 relative z-10">
      {/* Section Header */}
      <div className="text-center">
        <div className="text-5xl mb-6">{section.icon}</div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
          {section.title}
        </h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">{section.description}</p>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {section.lessons.map((lesson, index) => {
          const isCompleted = completedLessons.has(lesson.id);
          return (
            <Card 
              key={lesson.id}
              className="cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-200 bg-white shadow-sm"
              onClick={() => onLessonSelect(lesson.id)}
            >
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="text-sm font-semibold text-slate-700 border-slate-300 bg-slate-50">
                    Lesson {index + 1}
                  </Badge>
                  {isCompleted && (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  )}
                </div>
                <CardTitle className="text-xl leading-tight text-slate-900 font-black tracking-tight">
                  {lesson.title}
                </CardTitle>
                <CardDescription className="text-slate-600 text-base leading-relaxed">
                  {lesson.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className={`${getDifficultyColor(lesson.difficulty)} border font-medium`}>
                      {lesson.difficulty}
                    </Badge>
                    <div className="flex items-center text-sm text-slate-600 font-medium">
                      <Clock className="w-4 h-4 mr-2" />
                      {lesson.duration}
                    </div>
                  </div>
                  <div className="text-sm">
                    <div className="flex items-center mb-3">
                      <Target className="w-4 h-4 mr-2 text-slate-500" />
                      <span className="font-semibold text-slate-700">Learning Objectives:</span>
                    </div>
                    <ul className="list-disc list-inside space-y-2 ml-6">
                      {lesson.objectives.slice(0, 2).map((objective, i) => (
                        <li key={i} className="text-sm text-slate-600 leading-relaxed">{objective}</li>
                      ))}
                      {lesson.objectives.length > 2 && (
                        <li className="text-sm text-slate-500 font-medium">
                          +{lesson.objectives.length - 2} more objectives...
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// Lesson Detail Component
function LessonDetailView({ 
  lesson, 
  section,
  isCompleted, 
  onMarkComplete, 
  onBack,
  onNavigateLesson
}: {
  lesson: LessonContent;
  section: LessonSection;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onBack: () => void;
  onNavigateLesson: (lessonId: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'theory' | 'practice' | 'resources' | 'assessment'>('theory');

  // Find current lesson index and navigation options
  const currentLessonIndex = section.lessons.findIndex(l => l.id === lesson.id);
  const previousLesson = currentLessonIndex > 0 ? section.lessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex < section.lessons.length - 1 ? section.lessons[currentLessonIndex + 1] : null;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-50 text-green-700 border-green-200';
      case 'intermediate': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'advanced': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 relative z-10">
      {/* Lesson Header */}
      <Card className="border border-slate-200 bg-white shadow-sm">
        <CardHeader className="pb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-6">
              <Badge className={`${getDifficultyColor(lesson.difficulty)} border font-medium px-3 py-1`}>
                {lesson.difficulty}
              </Badge>
              <div className="flex items-center text-base text-slate-600 font-medium">
                <Clock className="w-5 h-5 mr-2" />
                {lesson.duration}
              </div>
            </div>
            {isCompleted && (
              <div className="flex items-center text-green-600">
                <CheckCircle className="w-6 h-6 mr-3" />
                <span className="text-base font-semibold">Completed</span>
              </div>
            )}
          </div>
          <CardTitle className="text-3xl md:text-4xl text-slate-900 font-black tracking-tight mb-4">
            {lesson.title}
          </CardTitle>
          <CardDescription className="text-xl text-slate-600 leading-relaxed">{lesson.description}</CardDescription>
        </CardHeader>
      </Card>

      {/* Learning Objectives */}
      <Card className="border border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl flex items-center text-slate-900 font-black tracking-tight">
            <Target className="w-6 h-6 mr-3 text-slate-600" />
            Learning Objectives
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {lesson.objectives.map((objective, index) => (
              <li key={index} className="flex items-start">
                <div className="w-3 h-3 bg-slate-900 rounded-full mt-2 mr-4 flex-shrink-0" />
                <span className="text-slate-700 text-base leading-relaxed">{objective}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Prerequisites */}
      {lesson.prerequisites.length > 0 && (
        <Card className="border border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center text-slate-900 font-black tracking-tight">
              <BookOpen className="w-6 h-6 mr-3 text-slate-600" />
              Prerequisites
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {lesson.prerequisites.map((prerequisite, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-3 h-3 bg-slate-700 rounded-full mt-2 mr-4 flex-shrink-0" />
                  <span className="text-slate-700 text-base leading-relaxed">{prerequisite}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Content Tabs */}
      <Card className="border border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <div className="flex space-x-2 bg-slate-50 rounded-xl p-2">
            {[
              { key: 'theory', label: 'Theory' },
              { key: 'practice', label: 'Practice' },
              { key: 'resources', label: 'Resources' },
              { key: 'assessment', label: 'Assessment' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'theory' | 'practice' | 'resources' | 'assessment')}
                className={`flex-1 py-3 px-6 rounded-lg text-base font-semibold transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="pt-8">
          {activeTab === 'theory' && (
            <div className="prose prose-slate max-w-none">
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-base">
                {lesson.content.theory}
              </div>
            </div>
          )}
          
          {activeTab === 'practice' && (
            <div className="prose prose-slate max-w-none">
              <div className="whitespace-pre-wrap text-slate-800 leading-relaxed font-mono text-sm bg-slate-50 p-6 rounded-xl overflow-x-auto border border-slate-200">
                {lesson.content.practice}
              </div>
              {lesson.content.examples.length > 0 && (
                <div className="mt-8">
                  <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight">Examples</h4>
                  <ul className="space-y-4">
                    {lesson.content.examples.map((example, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-3 h-3 bg-green-600 rounded-full mt-2 mr-4 flex-shrink-0" />
                        <span className="text-slate-700 text-base leading-relaxed">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {lesson.content.exercises.length > 0 && (
                <div className="mt-8">
                  <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight">Exercises</h4>
                  <ul className="space-y-4">
                    {lesson.content.exercises.map((exercise, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-3 h-3 bg-orange-600 rounded-full mt-2 mr-4 flex-shrink-0" />
                        <span className="text-slate-700 text-base leading-relaxed">{exercise}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'resources' && (
            <div className="space-y-8">
              {lesson.resources.links.length > 0 && (
                <div>
                  <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight">Useful Links</h4>
                  <ul className="space-y-4">
                    {lesson.resources.links.map((link, index) => (
                      <li key={index}>
                        <a 
                          href={link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline text-base"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {lesson.resources.tools.length > 0 && (
                <div>
                  <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight">Recommended Tools</h4>
                  <ul className="space-y-4">
                    {lesson.resources.tools.map((tool, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-3 h-3 bg-purple-600 rounded-full mt-2 mr-4 flex-shrink-0" />
                        <span className="text-slate-700 text-base leading-relaxed">{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {lesson.resources.documentation.length > 0 && (
                <div>
                  <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight">Documentation</h4>
                  <ul className="space-y-4">
                    {lesson.resources.documentation.map((doc, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-3 h-3 bg-cyan-600 rounded-full mt-2 mr-4 flex-shrink-0" />
                        <span className="text-slate-700 text-base leading-relaxed">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'assessment' && (
            <div className="space-y-8">
              {lesson.assessment.questions.length > 0 && (
                <div>
                  <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight">Review Questions</h4>
                  <ul className="space-y-4">
                    {lesson.assessment.questions.map((question, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-7 h-7 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-slate-700 text-base leading-relaxed">{question}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {lesson.assessment.tasks.length > 0 && (
                <div>
                  <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight">Practical Tasks</h4>
                  <ul className="space-y-4">
                    {lesson.assessment.tasks.map((task, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-7 h-7 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-slate-700 text-base leading-relaxed">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lesson Navigation */}
      <Card className="border border-slate-200 bg-white shadow-sm">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {previousLesson ? (
                <Button 
                  variant="outline" 
                  onClick={() => onNavigateLesson(previousLesson.id)}
                  className="flex items-center space-x-3 border-2 border-slate-300 hover:border-slate-400 px-6 py-3 text-base font-semibold"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Previous: {previousLesson.title}</span>
                </Button>
              ) : (
                <div className="w-20"></div>
              )}
            </div>
            
            <div className="text-center">
              <p className="text-base text-slate-700 font-semibold">
                Lesson {currentLessonIndex + 1} of {section.lessons.length}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                {section.lessons.map((_, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 rounded-full ${
                      index === currentLessonIndex 
                        ? 'bg-slate-900' 
                        : index < currentLessonIndex 
                          ? 'bg-green-500' 
                          : 'bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {nextLesson ? (
                <Button 
                  variant="outline" 
                  onClick={() => onNavigateLesson(nextLesson.id)}
                  className="flex items-center space-x-3 border-2 border-slate-300 hover:border-slate-400 px-6 py-3 text-base font-semibold"
                >
                  <span>Next: {nextLesson.title}</span>
                  <ChevronRight className="w-5 h-5" />
                </Button>
              ) : (
                <div className="w-20"></div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack} className="flex items-center space-x-2 text-black border-black hover:bg-black hover:text-white">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Lessons</span>
        </Button>
        
        {!isCompleted && (
          <Button onClick={onMarkComplete} className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
            <CheckCircle className="w-4 h-4" />
            <span>Mark as Complete</span>
          </Button>
        )}
      </div>
    </div>
  );
}