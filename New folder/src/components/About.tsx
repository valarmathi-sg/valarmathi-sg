import { GraduationCap, Award } from 'lucide-react';
import { COMPETENCIES, EDUCATION } from '../data';

export default function About() {
  return (
    <section className="bg-white py-20 border-b border-[#191c1e]/10" id="about">
      <div className="max-w-[1200px] mx-auto px-5 md:px-16">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Side Header (Sticky) */}
          <div className="md:col-span-4">
            <h2 className="text-3xl font-display font-bold text-black leading-tight sticky top-24">
              Strategic Expertise & <br />
              <span className="text-[#515f74] font-semibold">Measured Results</span>
            </h2>
          </div>

          {/* Core Content */}
          <div className="md:col-span-8 flex flex-col gap-10">
            <p className="text-lg font-sans text-[#45464d] leading-relaxed">
              My career spans entrepreneurship, education administration, client success, corporate training, and finance — a path that's given me a unique ability to connect people, process, and results. I specialize in bridging the gap between educational institutional goals and student success through strategic funnel management and relationship building.
            </p>

            {/* Skills / Core Competencies */}
            <div id="skills" className="scroll-mt-24">
              <h3 className="text-xs font-sans font-bold text-[#515f74] uppercase tracking-widest mb-4">
                CORE COMPETENCIES
              </h3>
              <div className="flex flex-wrap gap-2">
                {COMPETENCIES.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-[#F1F5F9] text-black px-4 py-2 rounded-full font-sans text-xs font-semibold border border-[#c6c6cd]/30 hover:bg-[#eceef0] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Education Cards */}
            <div>
              <h3 className="text-xs font-sans font-bold text-[#515f74] uppercase tracking-widest mb-4">
                EDUCATION & CREDENTIALS
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 rounded-lg bg-white border border-[#76777d]/10 shadow-[0px_4px_20px_rgba(15,23,42,0.03)] flex gap-4 items-start"
                  >
                    <div className="p-3 bg-[#f2f4f6] rounded text-black shrink-0">
                      {edu.iconName === 'school' ? (
                        <GraduationCap className="w-5 h-5" />
                      ) : (
                        <Award className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-black font-display text-sm mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-[#515f74] font-sans">
                        {edu.institution}, {edu.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
