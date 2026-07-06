import { MouseEvent } from 'react';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#131b2e] text-[#7c839b] w-full py-16 border-t border-[#c6c6cd]/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-16 flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-sm">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="text-white w-5 h-5" />
            <span className="text-lg font-display text-white font-bold tracking-tight">
              VALARMATHI S.
            </span>
          </div>
          <p className="text-sm font-sans mt-4 leading-relaxed text-[#7c839b]/90">
            Driving educational excellence through strategic leadership and student-focused admissions management.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-xs font-sans font-bold uppercase tracking-wider text-white/50">
            Connect
          </p>
          <div className="flex flex-col gap-2.5 text-xs font-sans font-semibold">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#bec6e0] hover:text-white underline decoration-[#008080] decoration-2 underline-offset-4 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#bec6e0] hover:text-white underline decoration-[#008080] decoration-2 underline-offset-4 transition-colors"
            >
              Twitter
            </a>
            <a
              href="mailto:Valar134g@gmail.com"
              className="text-[#bec6e0] hover:text-white underline decoration-[#008080] decoration-2 underline-offset-4 transition-colors"
            >
              Email
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, 'contact')}
              className="text-[#bec6e0] hover:text-white underline decoration-[#008080] decoration-2 underline-offset-4 transition-colors"
            >
              Admissions Portal
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 md:px-16 mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 items-center">
        <p className="text-xs font-sans text-white/40">
          © {currentYear} VALARMATHI S. ALL RIGHTS RESERVED.
        </p>
        <p className="text-[10px] font-sans text-white/30 tracking-widest uppercase">
          Academic Leadership Systems
        </p>
      </div>
    </footer>
  );
}
