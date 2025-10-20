'use client';

import { Clock } from 'lucide-react';

export default function ProgressIndicator() {
  const hours = [
    { id: 1, title: 'Project Setup & Hero Section', completed: false },
    { id: 2, title: 'Tailwind Basics', completed: false },
    { id: 3, title: 'React Components & JSX', completed: false },
    { id: 4, title: 'Mini Project: Profile Card Page', completed: false },
  ];

  return (
    <div className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Session Progress</span>
          </div>
          
          <div className="hidden sm:flex items-center space-x-4">
            {hours.map((hour, index) => (
              <div key={hour.id} className="flex items-center">
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
                  ${hour.completed 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                  }
                `}>
                  {hour.id}
                </div>
                {index < hours.length - 1 && (
                  <div className={`
                    w-8 h-0.5 mx-2
                    ${hour.completed ? 'bg-green-500' : 'bg-gray-200'}
                  `} />
                )}
              </div>
            ))}
          </div>

          <div className="text-sm text-gray-600">
            4 Hours Total
          </div>
        </div>
      </div>
    </div>
  );
}