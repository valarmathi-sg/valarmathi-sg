import { useState } from 'react';
import { ChevronDown, ChevronUp, Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data';

export default function ExperienceTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>("exp-1");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-20 bg-white border-b border-[#191c1e]/10" id="experience">
      <div className="max-w-[1200px] mx-auto px-5 md:px-16">
        <h2 className="text-3xl font-display font-bold text-black mb-12 text-center md:text-left">
          Professional Journey
        </h2>

        {/* Timeline wrapper */}
        <div className="relative space-y-12 pb-4 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:width-[2px] before:bg-[#c6c6cd] timeline-line">
          {EXPERIENCE.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            const isCurrent = index === 0;

            return (
              <div key={exp.id} className="relative pl-10 md:pl-12 group">
                {/* Timeline Node Point */}
                <div
                  className={`absolute left-0 top-1.5 w-4 h-4 rounded-full z-10 border-2 border-white transition-all duration-300 ${
                    isCurrent
                      ? 'bg-black scale-110 shadow-md ring-2 ring-black/20'
                      : 'bg-[#515f74] group-hover:bg-black group-hover:scale-105'
                  }`}
                />

                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span
                      className={`text-[10px] font-sans font-bold px-2.5 py-1 rounded tracking-wider uppercase ${
                        isCurrent
                          ? 'text-[#0c9488] bg-[#89f5e7]/20 font-bold'
                          : 'text-[#515f74] bg-[#eceef0]'
                      }`}
                    >
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-display font-bold text-black group-hover:text-[#008080] transition-colors">
                      {exp.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#515f74] font-semibold flex items-center gap-1.5 font-sans">
                    <Briefcase className="w-4 h-4 text-[#76777d]" />
                    {exp.company}
                  </p>

                  <p className="text-sm text-[#45464d] leading-relaxed max-w-3xl mt-1">
                    {exp.description}
                  </p>

                  {/* Expandable Bullets Panel */}
                  <div className="mt-2">
                    <button
                      onClick={() => toggleExpand(exp.id)}
                      className="text-xs font-sans font-bold text-black hover:text-[#008080] flex items-center gap-1 focus:outline-none transition-colors uppercase tracking-wider cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Hide Details <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          View Key Contributions <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 bg-[#f2f4f6] p-4 rounded-lg border border-[#76777d]/10 max-w-3xl animate-fadeIn">
                        <ul className="space-y-2">
                          {exp.bullets.map((bullet, idx) => (
                            <li key={idx} className="text-xs text-[#45464d] leading-relaxed flex items-start gap-2">
                              <span className="text-[#008080] font-bold mt-0.5">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
