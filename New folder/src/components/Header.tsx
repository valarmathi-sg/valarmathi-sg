import { useState, useEffect, MouseEvent } from 'react';
import { Menu, X, BookOpen, Home, User, Briefcase, Brain, Mail } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'case-studies', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setIsDrawerOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 bg-[#f7f9fb] border-b border-[#191c1e]/10 transition-all duration-300 ${
          isScrolled ? 'shadow-md h-16' : 'h-20'
        }`}
        id="app-header"
      >
        <div className="flex justify-between items-center max-w-[1200px] mx-auto px-5 md:px-16 h-full">
          <div className="flex items-center gap-2">
            <BookOpen className="text-black w-6 h-6" />
            <span className="text-xl font-display font-bold tracking-tight text-black">
              VALARMATHI S.
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className={`font-sans text-sm font-semibold tracking-wider transition-colors duration-200 pb-1 border-b-2 ${
                activeSection === 'home'
                  ? 'text-black border-black'
                  : 'text-[#515f74] border-transparent hover:text-black'
              }`}
            >
              HOME
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, 'about')}
              className={`font-sans text-sm font-semibold tracking-wider transition-colors duration-200 pb-1 border-b-2 ${
                activeSection === 'about'
                  ? 'text-black border-black'
                  : 'text-[#515f74] border-transparent hover:text-black'
              }`}
            >
              ABOUT
            </a>
            <a
              href="#case-studies"
              onClick={(e) => handleNavClick(e, 'case-studies')}
              className={`font-sans text-sm font-semibold tracking-wider transition-colors duration-200 pb-1 border-b-2 ${
                activeSection === 'case-studies'
                  ? 'text-black border-black'
                  : 'text-[#515f74] border-transparent hover:text-black'
              }`}
            >
              CASE STUDIES
            </a>
            <a
              href="#experience"
              onClick={(e) => handleNavClick(e, 'experience')}
              className={`font-sans text-sm font-semibold tracking-wider transition-colors duration-200 pb-1 border-b-2 ${
                activeSection === 'experience'
                  ? 'text-black border-black'
                  : 'text-[#515f74] border-transparent hover:text-black'
              }`}
            >
              JOURNEY
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className={`font-sans text-sm font-semibold tracking-wider transition-colors duration-200 pb-1 border-b-2 ${
                activeSection === 'contact'
                  ? 'text-black border-black'
                  : 'text-[#515f74] border-transparent hover:text-black'
              }`}
            >
              CONTACT
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={onContactClick}
              className="hidden md:block px-4 py-2 bg-black text-white text-xs font-semibold rounded uppercase tracking-wider transition-transform active:scale-95 cursor-pointer hover:bg-neutral-800"
            >
              CONTACT
            </button>
            <button
              className="md:hidden text-black focus:outline-none p-1"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setIsDrawerOpen(false)}
        />
        <aside
          className={`absolute right-0 h-full w-80 bg-[#f7f9fb] shadow-lg flex flex-col p-6 transform transition-transform duration-300 ${
            isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center mb-8">
            <span className="text-lg font-display font-bold text-black tracking-widest">
              NAVIGATION
            </span>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="text-black focus:outline-none p-1"
              aria-label="Close Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="flex flex-col gap-3">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className={`flex items-center gap-4 p-4 rounded-lg font-sans font-semibold text-sm transition-all ${
                activeSection === 'home'
                  ? 'text-black bg-[#d5e3fc]/30'
                  : 'text-[#515f74] hover:bg-[#eceef0]'
              }`}
            >
              <Home className="w-5 h-5" /> Home
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, 'about')}
              className={`flex items-center gap-4 p-4 rounded-lg font-sans font-semibold text-sm transition-all ${
                activeSection === 'about'
                  ? 'text-black bg-[#d5e3fc]/30'
                  : 'text-[#515f74] hover:bg-[#eceef0]'
              }`}
            >
              <User className="w-5 h-5" /> About
            </a>
            <a
              href="#case-studies"
              onClick={(e) => handleNavClick(e, 'case-studies')}
              className={`flex items-center gap-4 p-4 rounded-lg font-sans font-semibold text-sm transition-all ${
                activeSection === 'case-studies'
                  ? 'text-black bg-[#d5e3fc]/30'
                  : 'text-[#515f74] hover:bg-[#eceef0]'
              }`}
            >
              <Briefcase className="w-5 h-5" /> Case Studies
            </a>
            <a
              href="#experience"
              onClick={(e) => handleNavClick(e, 'experience')}
              className={`flex items-center gap-4 p-4 rounded-lg font-sans font-semibold text-sm transition-all ${
                activeSection === 'experience'
                  ? 'text-black bg-[#d5e3fc]/30'
                  : 'text-[#515f74] hover:bg-[#eceef0]'
              }`}
            >
              <Brain className="w-5 h-5" /> Professional Journey
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className={`flex items-center gap-4 p-4 rounded-lg font-sans font-semibold text-sm transition-all ${
                activeSection === 'contact'
                  ? 'text-black bg-[#d5e3fc]/30'
                  : 'text-[#515f74] hover:bg-[#eceef0]'
              }`}
            >
              <Mail className="w-5 h-5" /> Contact
            </a>
          </nav>
        </aside>
      </div>
    </>
  );
}
