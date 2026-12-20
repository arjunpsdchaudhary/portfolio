import React, { useState } from 'react';
import { portfolioData, Project } from '../data/portfolioData';
import { LmsDemo } from './demos/LmsDemo';
import { ChatDemo } from './demos/ChatDemo';
import { Play, CheckCircle, Sparkles, X, ExternalLink, Github, Info } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeModal, setActiveModal] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === activeCategory);

  const renderDemoComponent = (demoType: string) => {
    switch (demoType) {
      case 'lms': return <LmsDemo />;
      case 'chat': return <ChatDemo />;
      default: return null;
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#eeedf0] border-y border-[#d9dee5]">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#294d73]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#294d73]/8 text-[#315d86] text-xs font-mono mb-3">
            <FolderGit2 size={14} />
            <span>Showcase & Live Simulators</span>
          </div> */}
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#202a38] tracking-tight">
             <span className="bg-gradient-to-r from-[#42698f] via-[#42698f] to-[#42698f] bg-clip-text text-transparent">Engineering Projects</span>
          </h2>
          {/* <p className="mt-4 text-[#4d5968] text-base sm:text-lg max-w-2xl mx-auto">
            Click <strong className="text-[#202a38]">"Launch Live Simulator"</strong> on any project to interactively experience its core architecture directly in your browser.
          </p> */}

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'fullstack', label: 'Graph & Enterprise (Neo4j / Flow)' },
              { id: 'web', label: 'Web Systems & RBAC' },
              { id: 'mobile', label: 'Mobile Apps & Sockets' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#294d73] text-white shadow-lg shadow-[#294d73]/10 font-semibold scale-105'
                    : 'bg-[#eeedf0] border border-[#d9dee5] text-[#657184] hover:text-[#202a38] hover:border-[#cbd3dd]'
                }`}
              >
               
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#eeedf0] rounded-3xl border border-[#d9dee5] overflow-hidden flex flex-col justify-between hover:border-[#cbd3dd] transition-all duration-300 group shadow-xl"
            >
              <div className="p-6 sm:p-8">
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] uppercase font-mono font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r ${project.color} text-[#202a38] shadow`}>
                    {project.category.toUpperCase()}
                  </span>
                  {/* <div className="flex items-center gap-1.5 text-xs text-[#52765d] font-mono bg-[#52765d]/10 px-2 py-0.5 rounded border border-[#52765d]/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#52765d] animate-ping" />
                    Interactive Simulator
                  </div> */}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#202a38] mb-1 group-hover:text-[#315d86] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[#315d86] font-mono font-medium mb-4">
                  {project.subtitle}
                </p>

                <p className="text-[#4d5968] text-sm leading-relaxed mb-6">
                  {project.summary}
                </p>

                {/* Tech Tags */}
                <div className="mb-6">
                  <p className="text-[10px] uppercase font-mono tracking-wider text-[#657184] mb-2 font-semibold">Technologies</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 rounded bg-[#e7e9ed] border border-[#cbd3dd] text-[#4d5968] text-xs font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features Highlights */}
                <div className="space-y-2 mb-6 pt-4 border-t border-[#d9dee5]">
                  <p className="text-[10px] uppercase font-mono tracking-wider text-[#657184] mb-2 font-semibold">Core Capabilities</p>
                  {project.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#4d5968]">
                      <CheckCircle size={14} className="text-[#315d86] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project links and optional interactive details */}
              <div className="p-6 pt-0 mt-auto flex flex-wrap gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[140px] py-3 px-4 rounded-xl bg-[#294d73] hover:bg-[#42698f] text-white font-semibold text-sm shadow-lg shadow-[#294d73]/10 inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>Live Project</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[120px] py-3 px-4 rounded-xl border border-[#cbd3dd] bg-[#f7f6f2] hover:bg-[#e8edf3] text-[#294d73] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Github size={16} />
                    <span>Source Code</span>
                  </a>
                )}
                {project.demoType !== 'none' && (
                  <button
                    onClick={() => setActiveModal(project)}
                    className="w-full py-3 px-4 rounded-xl border border-[#d9dee5] bg-[#eeedf0] hover:bg-[#e7e9ed] text-[#4d5968] font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Info size={16} />
                    <span>Explore Details</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Modal Popup for Live Simulators */}
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div className="bg-[#f7f6f2] border border-[#cbd3dd] rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
              {/* Modal Header */}
              <div className="p-6 bg-[#eeedf0] border-b border-[#d9dee5] flex items-center justify-between sticky top-0 z-20 backdrop-blur-md">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#315d86] mb-1">
                    <Sparkles size={14} /> Architecture Simulation Environment
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#202a38] flex items-center gap-3">
                    {activeModal.title}
                    <span className="text-xs px-2.5 py-1 rounded-full bg-[#294d73]/10 text-[#315d86] font-mono font-normal">
                      {activeModal.subtitle}
                    </span>
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-2 rounded-xl bg-[#e7e9ed] hover:bg-[#dfe3e9] text-[#657184] hover:text-[#202a38] transition-colors cursor-pointer"
                  title="Close Modal"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8 space-y-8 flex-1">
                <div>
                  <h4 className="text-sm font-mono text-[#657184] uppercase tracking-wider mb-2">Detailed Overview</h4>
                  <p className="text-[#4d5968] text-sm sm:text-base leading-relaxed">
                    {activeModal.description}
                  </p>
                </div>

                {/* Embedded Live Simulator */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-mono text-[#52765d] uppercase tracking-wider flex items-center gap-2">
                      <Play size={14} className="fill-emerald-400" /> Interactive Browser Simulator
                    </h4>
                    <span className="text-[10px] text-[#657184] font-mono">Simulating client & server interaction</span>
                  </div>
                  <div className="rounded-2xl border border-[#cbd3dd] overflow-hidden shadow-2xl">
                    {renderDemoComponent(activeModal.demoType)}
                  </div>
                </div>

                {/* Tech & Feature Grid inside Modal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#d9dee5]">
                  <div>
                    <h5 className="text-xs uppercase font-mono text-[#657184] mb-3 font-semibold">Tech Stack Employed</h5>
                    <div className="flex flex-wrap gap-2">
                      {activeModal.technologies.map((t, idx) => (
                        <span key={idx} className="px-3 py-1.5 rounded-lg bg-[#eeedf0] border border-[#d9dee5] text-[#4d5968] text-xs font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-xs uppercase font-mono text-[#657184] mb-3 font-semibold">Architectural Highlights</h5>
                    <div className="space-y-2">
                      {activeModal.features.map((f, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#4d5968]">
                          <CheckCircle size={14} className="text-[#52765d] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-[#eeedf0] border-t border-[#d9dee5] flex items-center justify-between">
                <div className="text-xs text-[#657184] font-mono">
                  Engineered by Arjun P. Chaudhary • Nepal
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#e7e9ed] hover:bg-[#dfe3e9] text-[#202a38] font-medium text-sm transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
