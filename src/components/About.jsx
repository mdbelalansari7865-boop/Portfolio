import React from 'react';
import { personalInfo } from '../data/portfolio';
import { 
  User, 
  GraduationCap, 
  Code2, 
  BookOpen, 
  Layers, 
  Target, 
  CheckCircle, 
  Sparkles,
  MapPin
} from 'lucide-react';

export default function About() {
  const { about } = personalInfo;

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/30 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 mb-3">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Crafting Digital Solutions with Code & Passion
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            A concise overview of my academic background, technical focus, and aspirations as a developer.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Story & Details */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Primary Bio Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
                <span>Who I Am</span>
              </h3>
              
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.intro}
              </p>
              
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.journey}
              </p>

              {/* What I'm Studying & Location Highlight */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      College
                    </h4>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                      {personalInfo.college}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Location
                    </h4>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Interests */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                <Code2 className="w-5 h-5 text-indigo-500" />
                <span>Technical Interests</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {about.interests.map((interest, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/50"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                      {interest}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Learning, Project Types & Goals */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* What I'm Learning */}
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-indigo-900/10 via-white to-white dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900 border border-indigo-200/80 dark:border-indigo-900/50 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-base">
                <BookOpen className="w-5 h-5" />
                <span>What I'm Currently Learning</span>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.learning}
              </p>
            </div>

            {/* Types of Projects I Build */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-base">
                <Layers className="w-5 h-5" />
                <span>What Type of Projects I Build</span>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.projectTypes}
              </p>
            </div>

            {/* Career Goals */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-base">
                <Target className="w-5 h-5" />
                <span>My Career Goals</span>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.goals}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
