import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Mail, Phone, MapPin, Download, Sparkles, BookOpen } from 'lucide-react';
import { COMPETENCIES, EDUCATION, EXPERIENCE } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 print:p-0 print:static print:inset-auto">
          {/* Backdrop (hidden in print) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs print:hidden"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-4xl h-[92vh] bg-white rounded-xl shadow-2xl z-10 overflow-hidden flex flex-col border border-[#76777d]/20 print:border-none print:shadow-none print:h-auto print:static print:overflow-visible"
          >
            {/* Top Toolbar (hidden in print) */}
            <div className="bg-[#131b2e] text-white px-6 py-4 flex justify-between items-center print:hidden border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-sans font-bold bg-[#008080] px-2.5 py-1 rounded tracking-wider uppercase">
                  OFFICIAL RESUME
                </span>
                <span className="text-sm font-display font-medium text-[#bec6e0]">
                  Valarmathi S. (10+ Years Experience)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#008080] hover:bg-[#006666] text-white text-xs font-bold rounded uppercase tracking-wider transition-all cursor-pointer active:scale-95"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  className="bg-white/10 text-white hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer"
                  aria-label="Close CV"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Content Body */}
            <div className="flex-grow p-6 md:p-10 overflow-y-auto print:overflow-visible print:p-0 bg-white">
              <div className="max-w-[800px] mx-auto bg-white relative p-4 md:p-8 border border-neutral-100 rounded-lg shadow-xs print:border-none print:shadow-none print:p-0 min-h-[1050px] overflow-hidden">
                
                {/* Decorative PDF Elements - Yellow Circle and Blue Bottom circles */}
                <div className="absolute top-[-50px] left-[-50px] w-52 h-52 bg-[#F6C844] rounded-full opacity-90 -z-0 pointer-events-none print:block print:opacity-100"></div>
                <div className="absolute bottom-[-60px] right-[-30px] w-48 h-48 bg-[#9DD4E9] rounded-full opacity-60 -z-0 pointer-events-none print:block print:opacity-100"></div>
                <div className="absolute bottom-[-110px] right-[100px] w-48 h-48 bg-[#F6C844] rounded-full opacity-80 -z-0 pointer-events-none print:block print:opacity-100"></div>

                <div className="relative z-10 space-y-8 font-sans text-black">
                  
                  {/* CV Header: Two Column Top */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 pt-6">
                    <div className="relative pl-4">
                      {/* Big Initials / Name overlay on the gold circle background */}
                      <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight text-black uppercase leading-none">
                        VALARMATHI
                      </h1>
                      <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-black uppercase leading-none mt-1">
                        .S
                      </h2>
                    </div>
                    
                    <div className="text-right space-y-1 text-xs text-neutral-800 md:self-end">
                      <p className="font-semibold text-neutral-900 flex items-center justify-end gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#515f74]" /> Hosur / Coimbatore, Tamil Nadu, India
                      </p>
                      <p className="font-semibold text-neutral-900 flex items-center justify-end gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#515f74]" /> +91 8122845327
                      </p>
                      <p className="font-semibold text-[#008080] flex items-center justify-end gap-1.5 hover:underline">
                        <Mail className="w-3.5 h-3.5" /> Valar1234g@gmail.com
                      </p>
                    </div>
                  </div>

                  {/* About Me Section */}
                  <div className="space-y-2 border-t border-neutral-200/60 pt-6">
                    <h3 className="text-xs font-sans font-extrabold text-[#131b2e] uppercase tracking-widest">
                      ABOUT ME
                    </h3>
                    <p className="text-xs text-neutral-700 leading-relaxed">
                      Analytical, energetic, and detail-oriented Client Success & Admissions Leader with <strong className="text-black font-bold">10+ years</strong> of experience across client success management, educational administration, admission counseling, corporate training, and financial analysis. Proven record of driving institutional growth, with <strong className="text-black font-bold">110+</strong> and <strong className="text-black font-bold">80+</strong> individual admissions secured during key tenures.
                    </p>
                  </div>

                  {/* Main Grid: Experience (Left/Wide) & Education/Skills (Right) */}
                  <div className="grid md:grid-cols-12 gap-8 items-start border-t border-neutral-200/60 pt-6">
                    
                    {/* Left Column: Experience (7 entries) */}
                    <div className="md:col-span-7 space-y-6">
                      <h3 className="text-xs font-sans font-extrabold text-[#131b2e] uppercase tracking-widest border-b border-neutral-200 pb-1 flex items-center gap-1.5">
                        EXPERIENCE
                      </h3>
                      
                      <div className="space-y-5">
                        {/* 1. Team Leader */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-[11px] text-black uppercase tracking-tight font-display leading-tight">
                            TEAM LEADER – CLIENT SUCCESS MANAGER
                          </h4>
                          <p className="text-[10px] font-bold text-neutral-800 leading-none">
                            YOUR CAMPUS EDU, RAMANATHAPURAM, COIMBATORE — JUNE 2022
                          </p>
                          <p className="text-[11px] text-neutral-700 leading-relaxed mt-1">
                            Trained telecallers and new hires on lead generation, sales, and query resolution; sourced, screened, and onboarded candidates; conducted interviews.
                          </p>
                        </div>

                        {/* 2. CEO & Tutor */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-[11px] text-black uppercase tracking-tight font-display leading-tight">
                            CEO AND TUTOR
                          </h4>
                          <p className="text-[10px] font-bold text-neutral-800 leading-none">
                            VCE, DHARGA & GSN ENCLAVE, HOSUR — 2012–2015 & 2018–2020
                          </p>
                          <p className="text-[11px] text-neutral-700 leading-relaxed mt-1">
                            Designed and delivered lesson plans covering grammar, vocabulary, pronunciation, and the four language skills; conducted assessments.
                          </p>
                        </div>

                        {/* 3. Senior Admission Counselor */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-[11px] text-black uppercase tracking-tight font-display leading-tight">
                            SENIOR ADMISSION COUNSELOR AND COORDINATOR
                          </h4>
                          <p className="text-[10px] font-bold text-neutral-800 leading-none">
                            ADVAITH INTERNATIONAL ACADEMY, BAGALUR ROAD, HOSUR — 2011–2015 & 2018–2020
                          </p>
                          <p className="text-[11px] text-neutral-700 leading-relaxed mt-1">
                            Oversaw daily operations and parent relations; drove marketing and admissions strategy; secured 110+ admissions (2011–15) and 80+ (2018–2020).
                          </p>
                        </div>

                        {/* 4. Soft Skill Spoken Trainer */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-[11px] text-black uppercase tracking-tight font-display leading-tight">
                            SOFT SKILL AND SPOKEN ENGLISH TRAINER
                          </h4>
                          <p className="text-[10px] font-bold text-neutral-800 leading-none">
                            CARES, MARUTHI NAGAR, HOSUR — 2019–2020
                          </p>
                          <p className="text-[11px] text-neutral-700 leading-relaxed mt-1">
                            Helped students build fluency, pronunciation, and confidence through real-life conversation practice.
                          </p>
                        </div>

                        {/* 5. Finance Account Analyst */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-[11px] text-black uppercase tracking-tight font-display leading-tight">
                            FINANCE AND ACCOUNT ANALYST
                          </h4>
                          <p className="text-[10px] font-bold text-neutral-800 leading-none">
                            YESUDAS MEDIA PVT. LTD., CHENNAI — JUNE 2016–2017
                          </p>
                          <p className="text-[11px] text-neutral-700 leading-relaxed mt-1">
                            Handled financial analysis, account evaluation, and branch operational support.
                          </p>
                        </div>

                        {/* 6. BDM Counselor */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-[11px] text-black uppercase tracking-tight font-display leading-tight">
                            BDM AND ADMISSION COUNSELOR
                          </h4>
                          <p className="text-[10px] font-bold text-neutral-800 leading-none">
                            TUV RHEINLAND NIFE ACADEMY PVT. LTD., COIMBATORE — 2015–2016
                          </p>
                          <p className="text-[11px] text-neutral-700 leading-relaxed mt-1">
                            Led marketing outreach, converted inquiries into admissions, and counseled students and parents.
                          </p>
                        </div>

                        {/* 7. Phone Banking */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-[11px] text-black uppercase tracking-tight font-display leading-tight">
                            PHONE BANKING OFFICER
                          </h4>
                          <p className="text-[10px] font-bold text-neutral-800 leading-none">
                            SAS MANAGEMENT PVT. LTD. (ICICI BANK), AMBATTUR, CHENNAI — 2006–2009
                          </p>
                          <p className="text-[11px] text-neutral-700 leading-relaxed mt-1">
                            Provided account information and resolved customer complaints while maintaining accurate records.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Education & Skills & Activities */}
                    <div className="md:col-span-5 space-y-6">
                      
                      {/* Education */}
                      <div className="space-y-4">
                        <h3 className="text-xs font-sans font-extrabold text-[#131b2e] uppercase tracking-widest border-b border-neutral-200 pb-1">
                          EDUCATION
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-extrabold text-[11px] text-black font-display uppercase leading-snug">
                              M.A. IN PUBLIC ADMINISTRATION
                            </h4>
                            <p className="text-[10px] font-bold text-neutral-800">
                              UNIVERSITY OF MADRAS, CHENNAI — 2003
                            </p>
                            <p className="text-[10px] text-neutral-600 mt-0.5">
                              Master's degree with a strong foundation in public administration and governance.
                            </p>
                          </div>
                          <div>
                            <h4 className="font-extrabold text-[11px] text-black font-display uppercase leading-snug">
                              B.A.
                            </h4>
                            <p className="text-[10px] font-bold text-neutral-800">
                              KRISHNAMMAL COLLEGE FOR WOMEN, PEELAMEDU, COIMBATORE — 1999
                            </p>
                            <p className="text-[10px] text-neutral-600 mt-0.5">
                              Undergraduate degree providing a comprehensive foundation for further studies.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Skills List */}
                      <div className="space-y-2">
                        <h3 className="text-xs font-sans font-extrabold text-[#131b2e] uppercase tracking-widest border-b border-neutral-200 pb-1">
                          SKILLS
                        </h3>
                        <ul className="grid grid-cols-1 gap-1.5 text-[11px] text-neutral-700 font-medium">
                          {COMPETENCIES.map((comp, idx) => (
                            <li key={idx} className="flex items-center gap-1.5">
                              <span className="w-1 h-1 bg-black rounded-full" />
                              <span className="capitalize">{comp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Activities Section */}
                      <div className="space-y-2">
                        <h3 className="text-xs font-sans font-extrabold text-[#131b2e] uppercase tracking-widest border-b border-neutral-200 pb-1">
                          ACTIVITIES
                        </h3>
                        <p className="text-[11px] text-neutral-700 leading-relaxed">
                          As a dedicated mentor and lifelong educator, I enjoy public speaking, counseling students and parents, and designing new training approaches. In my free time, I follow developments in public administration and educational strategy, and stay engaged with language development and communication training.
                        </p>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Bottom CV Actions (hidden in print) */}
            <div className="bg-[#f2f4f6] px-6 py-4 flex justify-between gap-3 print:hidden border-t border-[#76777d]/10 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-neutral-600">
                <Sparkles className="w-4 h-4 text-[#008080]" /> Standard PDF formatting layout optimized for printing.
              </div>
              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2 border border-[#c6c6cd] text-black text-xs font-bold rounded uppercase tracking-wider hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Close Window
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-5 py-2 bg-black hover:bg-neutral-800 text-white text-xs font-bold rounded uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download / Print PDF
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
