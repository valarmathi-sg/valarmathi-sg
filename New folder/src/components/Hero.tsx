import { MouseEvent } from 'react';

interface HeroProps {
  onDownloadResume: () => void;
}

export default function Hero({ onDownloadResume }: HeroProps) {
  const handleScrollToWork = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.getElementById('case-studies');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative min-h-[85vh] flex items-center bg-[#f7f9fb] overflow-hidden pt-20"
      id="home"
    >
      {/* Background Decoration Skew */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] md:opacity-[0.06] pointer-events-none">
        <div className="w-full h-full bg-black transform skew-x-12 translate-x-1/4"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 md:px-16 py-16 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <div className="text-center md:text-left flex flex-col items-center md:items-start">
          <span className="text-xs font-sans font-bold text-white bg-[#131b2e] px-4 py-1.5 rounded uppercase tracking-widest mb-6 inline-block shadow-sm">
            ENTREPRENEUR | ADMISSIONS LEADER
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-black tracking-tight mb-6 leading-tight">
            Valarmathi S.
          </h1>
          <p className="text-lg md:text-xl font-sans text-[#45464d] leading-relaxed max-w-xl mb-10">
            I've built my own tutoring business from the ground up, led admissions strategy that secured 190+ enrollments, and trained teams to turn inquiries into lasting relationships.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={handleScrollToWork}
              className="px-8 py-4 bg-[#008080] text-white font-sans text-xs font-bold rounded uppercase tracking-widest text-center hover:bg-[#006666] transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg cursor-pointer"
            >
              View My Work
            </button>
            <button
              onClick={onDownloadResume}
              className="px-8 py-4 border-2 border-black text-black font-sans text-xs font-bold rounded uppercase tracking-widest text-center hover:bg-black hover:text-white transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Download Resume
            </button>
          </div>
        </div>

        {/* Visual Showcase Accent - A highly professional placeholder layout */}
        <div className="hidden md:flex justify-center items-center relative">
          <div className="w-80 h-80 rounded-full border-4 border-[#c6c6cd]/30 flex items-center justify-center p-6 bg-white shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#131b2e]/10 to-[#008080]/10 opacity-60"></div>
            <div className="text-center relative z-10 p-4">
              <span className="block text-5xl mb-3 font-semibold text-black">10+</span>
              <span className="block text-xs font-sans font-bold text-[#515f74] tracking-widest uppercase mb-1">
                Years Experience
              </span>
              <p className="text-xs text-[#45464d] leading-normal max-w-[180px] mx-auto mt-2">
                In Admissions strategy, Training, and Business Management.
              </p>
            </div>
            {/* Soft orbiting rings */}
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-[#008080]/10 animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#131b2e]/5"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
