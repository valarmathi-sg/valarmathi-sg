import { useState, useEffect, FormEvent } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, Trash2, MessageSquare, Check } from 'lucide-react';
import { ContactMessage } from '../types';

export default function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [submitted, setSubmitted] = useState(false);

  // Load existing inquiries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('valarmathi_inquiries');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing stored inquiries', e);
      }
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) return;

    const newMsg: ContactMessage = {
      id: Date.now().toString(),
      fullName,
      email,
      message,
      timestamp: new Date().toLocaleString(),
    };

    const updated = [newMsg, ...messages];
    setMessages(updated);
    localStorage.setItem('valarmathi_inquiries', JSON.stringify(updated));

    // Reset Form
    setFullName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const handleDelete = (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    localStorage.setItem('valarmathi_inquiries', JSON.stringify(updated));
  };

  return (
    <section className="py-20 bg-[#f7f9fb]" id="contact">
      <div className="max-w-[1200px] mx-auto px-5 md:px-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Let's Connect Contact Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-6">
              Let's Connect
            </h2>
            <p className="text-base text-[#45464d] mb-10 leading-relaxed">
              Whether you're looking for admissions strategy, team training, or collaborative opportunities, I'm here to talk.
            </p>

            <div className="space-y-6">
              {/* Email Card */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-[#131b2e] flex items-center justify-center rounded-lg shadow-sm">
                  <Mail className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#515f74] font-bold tracking-widest uppercase">EMAIL</p>
                  <a
                    href="mailto:Valar134g@gmail.com"
                    className="text-black font-semibold hover:text-[#008080] transition-colors"
                  >
                    Valar134g@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-[#131b2e] flex items-center justify-center rounded-lg shadow-sm">
                  <Phone className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#515f74] font-bold tracking-widest uppercase">PHONE</p>
                  <a
                    href="tel:+918122845327"
                    className="text-black font-semibold hover:text-[#008080] transition-colors"
                  >
                    +91 8122845327
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#131b2e] flex items-center justify-center rounded-lg shadow-sm">
                  <MapPin className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#515f74] font-bold tracking-widest uppercase">LOCATION</p>
                  <p className="text-black font-semibold">Hosur / Coimbatore</p>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-black font-bold hover:text-[#008080] transition-colors hover:underline group cursor-pointer"
                >
                  <Linkedin className="w-5 h-5 text-[#515f74] group-hover:text-[#008080]" /> 
                  Follow on LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="tonal-layer-1 p-6 md:p-8 rounded-xl bg-white border border-[#76777d]/15 shadow-md">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#515f74] mb-2 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white border border-[#c6c6cd] px-4 py-3 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#008080] focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#515f74] mb-2 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#c6c6cd] px-4 py-3 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#008080] focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#515f74] mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#c6c6cd] px-4 py-3 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#008080] focus:border-transparent transition-all resize-none"
                  placeholder="How can I help you?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white font-sans text-xs font-bold py-4 rounded uppercase tracking-widest hover:bg-neutral-800 transition-all active:scale-95 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitted ? (
                  <>
                    <Check className="w-4 h-4 text-[#89f5e7]" /> Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Live Client Inbox Preview - Only visible if there are messages */}
        {messages.length > 0 && (
          <div className="mt-16 bg-white p-6 rounded-xl border border-[#76777d]/15 shadow-sm">
            <h3 className="text-sm font-display font-bold text-black uppercase tracking-wider flex items-center gap-2 mb-4 border-b border-[#76777d]/10 pb-3">
              <MessageSquare className="w-4 h-4 text-[#008080]" /> Local Inbox Preview ({messages.length})
              <span className="text-[10px] font-sans font-normal text-[#515f74] normal-case ml-auto">
                (Simulated persistence in browser local storage)
              </span>
            </h3>

            <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
              {messages.map((m) => (
                <div key={m.id} className="bg-[#f2f4f6] p-4 rounded-lg flex justify-between items-start border border-[#76777d]/10">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-bold text-xs text-black">{m.fullName}</span>
                      <span className="text-xs text-[#515f74]">&lt;{m.email}&gt;</span>
                      <span className="text-[10px] text-[#76777d]">{m.timestamp}</span>
                    </div>
                    <p className="text-xs text-[#45464d] leading-relaxed italic">"{m.message}"</p>
                  </div>
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="text-[#ba1a1a] hover:bg-[#ffdad6] p-1.5 rounded transition-colors cursor-pointer"
                    title="Delete inquiry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
