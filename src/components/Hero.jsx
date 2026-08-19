import React from 'react';
import { personalInfo } from '../data/portfolio';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowDown, 
  FileText, 
  Code, 
  Sparkles, 
  MapPin, 
  GraduationCap, 
  Terminal,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-[600px] h-96 sm:h-[600px] bg-indigo-600/15 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/10 dark:bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status / Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/80 text-indigo-700 dark:text-indigo-300 shadow-sm animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Full Stack Opportunities & Internships
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-semibold tracking-wide uppercase text-indigo-600 dark:text-indigo-400">
                Hi, I'm
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                MD BELAL{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-400 to-cyan-400">
                  ANSARI
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center lg:justify-start gap-2 pt-1">
                <span>{personalInfo.title}</span>
                <span className="text-indigo-500">⚡</span>
              </h2>
            </div>

            {/* Short Intro */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personalInfo.tagline} Currently an engineering student at <strong className="font-semibold text-slate-900 dark:text-white">{personalInfo.college}</strong> in <span className="font-medium text-indigo-600 dark:text-indigo-400">{personalInfo.location}</span>.
            </p>

            {/* Key Meta Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <GraduationCap className="w-4 h-4 text-indigo-500" />
                <span>SVIET Student</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <Code className="w-4 h-4 text-emerald-500" />
                <span>React & JavaScript</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, '#projects')}
                className="px-6 py-3 rounded-xl font-semibold text-sm sm:text-base text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-md shadow-indigo-600/25 transition-all duration-200 flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (personalInfo.resumeUrl === '#resume' || personalInfo.resumeUrl === '#') {
                    e.preventDefault();
                    alert("Resume link can be customized in src/data/portfolio.js with your Google Drive / PDF URL.");
                  }
                }}
                className="px-6 py-3 rounded-xl font-semibold text-sm sm:text-base text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 active:scale-95 transition-all duration-200 flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-indigo-500" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="px-6 py-3 rounded-xl font-semibold text-sm sm:text-base text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all duration-200 flex items-center gap-2"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Connect:
              </span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 transition-all duration-200"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 transition-all duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send an Email"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 transition-all duration-200"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Developer Mockup Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-slate-900 dark:bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl shadow-indigo-950/50 overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
              
              {/* Terminal Window Header */}
              <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>developer.config.js</span>
                </div>
                <div className="w-12"></div>
              </div>

              {/* Code Snippet Content */}
              <div className="p-5 font-mono text-xs sm:text-sm text-slate-300 space-y-2 overflow-x-auto">
                <p className="text-slate-500">// Personal Profile Data</p>
                <p>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-amber-300">developer</span> = &#123;
                </p>
                <div className="pl-4 space-y-1 text-slate-300">
                  <p>
                    <span className="text-cyan-400">name</span>:{' '}
                    <span className="text-emerald-300">"{personalInfo.name}"</span>,
                  </p>
                  <p>
                    <span className="text-cyan-400">role</span>:{' '}
                    <span className="text-emerald-300">"{personalInfo.title}"</span>,
                  </p>
                  <p>
                    <span className="text-cyan-400">college</span>:{' '}
                    <span className="text-emerald-300">"SVIET, Rajpura"</span>,
                  </p>
                  <p>
                    <span className="text-cyan-400">coreSkills</span>: [
                  </p>
                  <p className="pl-4 text-emerald-300">
                    "React", "Tailwind CSS", "JavaScript", "Python"
                  </p>
                  <p>],</p>
                  <p>
                    <span className="text-cyan-400">passion</span>:{' '}
                    <span className="text-emerald-300">"Clean Code & UI/UX"</span>,
                  </p>
                  <p>
                    <span className="text-cyan-400">status</span>:{' '}
                    <span className="text-emerald-300">"Ready for Work"</span>
                  </p>
                </div>
                <p>&#125;;</p>

                <div className="pt-3 border-t border-slate-800/80">
                  <p className="text-indigo-400">
                    &gt; <span className="text-slate-300">developer.getInTouch()</span>
                  </p>
                  <p className="text-emerald-400 text-xs flex items-center gap-1.5 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>mdbelalansari7865@gmail.com</span>
                  </p>
                </div>
              </div>

              {/* Bottom Quick Bar */}
              <div className="bg-slate-900/90 px-4 py-2.5 border-t border-slate-800/70 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  UTF-8
                </span>
                <span>JavaScript React</span>
                <span>Rajpura, IN</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
