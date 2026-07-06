import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { CASE_STUDIES } from '../data';
import { CaseStudy } from '../types';

export default function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section className="py-20 bg-[#f2f4f6]" id="case-studies">
      <div className="max-w-[1200px] mx-auto px-5 md:px-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-4">
            Key Impacts & Success Stories
          </h2>
          <p className="text-[#45464d] max-w-2xl mx-auto text-base">
            Concrete examples of how strategic intervention and operational leadership drive measurable growth in education and business.
          </p>
        </div>

        {/* Bento/Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CASE_STUDIES.map((item) => (
            <div
              key={item.id}
              className="tonal-layer-1 rounded-xl p-4 card-hover flex flex-col h-full bg-white border border-[#76777d]/10 transition-all duration-300 shadow-sm"
            >
              <div className="w-full h-40 bg-[#eceef0] rounded-lg mb-4 overflow-hidden relative group">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 left-2 text-[10px] bg-black text-white px-2 py-0.5 rounded font-sans uppercase font-bold tracking-wider">
                  {item.category.split(' & ')[0]}
                </span>
              </div>
              
              <h3 className="text-lg font-display font-bold text-black mb-2 leading-tight">
                {item.title}
              </h3>
              
              <p className="text-xs text-[#45464d] mb-6 flex-grow leading-relaxed">
                {item.description}
              </p>

              <button
                onClick={() => setSelectedCase(item)}
                className="text-xs font-sans font-bold text-black uppercase flex items-center gap-2 hover:translate-x-1 transition-transform group mt-auto text-left cursor-pointer"
              >
                Read More{' '}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Detailed Modal */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-[#f7f9fb] rounded-xl shadow-2xl overflow-y-auto z-10 border border-[#76777d]/20"
            >
              {/* Header Image Cover */}
              <div className="h-48 md:h-64 relative">
                <img
                  className="w-full h-full object-cover"
                  src={selectedCase.image}
                  alt={selectedCase.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e] via-[#131b2e]/60 to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black p-2 rounded-full transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-sans font-bold text-white bg-[#008080] px-3 py-1 rounded uppercase tracking-wider mb-2 inline-block">
                    {selectedCase.category}
                  </span>
                  <h3 className="text-xl md:text-3xl font-display font-bold text-white leading-tight">
                    {selectedCase.title}
                  </h3>
                </div>
              </div>

              {/* Modal Metadata & Context Grid */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-4 text-xs font-sans text-[#515f74] border-b border-[#76777d]/10 pb-4">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Clock className="w-4 h-4 text-[#008080]" /> DURATION: {selectedCase.duration}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-6 items-start">
                  {/* Left Column: Challenges */}
                  <div className="space-y-4">
                    <h4 className="font-display font-bold text-sm text-black uppercase tracking-wider flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-[#ba1a1a]" /> Core Challenges
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedCase.challenges.map((challenge, idx) => (
                        <li key={idx} className="text-xs text-[#45464d] leading-relaxed flex gap-2 items-start">
                          <span className="text-[#ba1a1a] font-bold mt-0.5">•</span>
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Strategic Solutions */}
                  <div className="space-y-4">
                    <h4 className="font-display font-bold text-sm text-black uppercase tracking-wider flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#008080]" /> Strategic Solutions
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedCase.solutions.map((sol, idx) => (
                        <li key={idx} className="text-xs text-[#45464d] leading-relaxed flex gap-2 items-start">
                          <span className="text-[#008080] font-bold mt-0.5">✓</span>
                          {sol}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Wide Column: Impact & Measured Metrics */}
                <div className="bg-[#131b2e] text-white p-6 rounded-lg space-y-4 mt-2">
                  <h4 className="font-display font-bold text-sm text-[#89f5e7] uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" /> Measured Impact & Success Metrics
                  </h4>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {selectedCase.impactMetrics.map((metric, idx) => (
                      <div key={idx} className="bg-white/5 p-4 rounded border border-white/10 flex flex-col justify-between">
                        <span className="text-lg font-bold text-white block mb-1">
                          0{idx + 1}
                        </span>
                        <p className="text-xs text-[#bec6e0] leading-relaxed">
                          {metric}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer close */}
                <div className="flex justify-end pt-4 border-t border-[#76777d]/10">
                  <button
                    onClick={() => setSelectedCase(null)}
                    className="px-5 py-2.5 bg-black text-white text-xs font-bold rounded uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Done Reading
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
