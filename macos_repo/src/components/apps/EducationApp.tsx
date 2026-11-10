import React from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  MapPin, 
  Award, 
  CheckCircle2,
  TrendingUp,
  FileCheck
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const EducationApp: React.FC = () => {
  return (
    <div className="h-full w-full bg-neutral-900/95 text-neutral-100 flex flex-col overflow-hidden select-text">
      {/* Top Toolbar */}
      <div className="h-12 px-5 border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-md flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-[13px] font-bold text-white tracking-tight">
              Education & Academic Milestones
            </h2>
            <p className="text-[10.5px] text-neutral-400">
              Centurion University of Technology and Management (CUTM)
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar">
        {portfolioData.education.map((edu) => (
          <div
            key={edu.id}
            className="p-5 rounded-2xl bg-gradient-to-br from-cyan-950/30 via-neutral-900 to-neutral-900 border border-cyan-800/40 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                {edu.scoreLabel}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[11px] font-bold border border-cyan-500/30">
                {edu.scoreLabel === 'CGPA' ? `${edu.score} CGPA` : `${edu.scoreLabel}: ${edu.score}`}
              </span>
            </div>

            <h3 className="text-[19px] font-bold text-white tracking-tight">{edu.degree}</h3>
            <p className="text-[14px] font-semibold text-cyan-400 mt-0.5">{edu.institution}</p>

            <div className="flex flex-wrap items-center gap-4 text-[12px] text-neutral-400 mt-2.5">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> {edu.period}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {edu.location}
              </span>
            </div>

            {edu.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {edu.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-[12px] text-neutral-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div>
          <h3 className="text-[11.5px] font-bold uppercase tracking-wider text-neutral-400 mb-3">
            Focus Areas Inside the Degree
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              'Artificial Intelligence & Machine Learning specialization',
              'RAG architectures & vector retrieval',
              'OCR & document AI',
              'Deep learning & neural networks',
              'Data structures & algorithms',
              'Database management (MySQL / SQLite)'
            ].map((area) => (
              <div
                key={area}
                className="p-3 rounded-xl bg-neutral-800/60 border border-neutral-700/60 flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-neutral-700/50 text-neutral-300">
                  <BookOpen className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-[12.5px] font-bold text-white">{area}</h4>
              </div>
            ))}
          </div>
          <p className="text-[10.5px] text-neutral-500 mt-2.5">
            Per-semester subject grades are not published here — the resume states the cumulative CGPA only.
          </p>
        </div>
      </div>
    </div>
  );
};
