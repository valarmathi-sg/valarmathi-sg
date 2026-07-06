import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import CaseStudies from './components/CaseStudies';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] font-sans overflow-x-hidden selection:bg-[#d5e3fc] selection:text-[#0d1c2e]">
      {/* Top Header Navigation */}
      <Header onContactClick={handleContactClick} />

      {/* Main Content Area */}
      <main className="flex flex-col">
        {/* Hero Landing */}
        <Hero onDownloadResume={() => setIsResumeOpen(true)} />

        {/* About & Competencies */}
        <About />

        {/* Impact Case Studies */}
        <CaseStudies />

        {/* Professional Career Path Timeline */}
        <ExperienceTimeline />

        {/* Contact form and information */}
        <ContactForm />
      </main>

      {/* Persistent Footer */}
      <Footer />

      {/* Printable professional resume modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
