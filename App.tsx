import React, { useState } from 'react';
import { TOOLS } from './constants';
import { ToolId } from './types';
import ToolInterface from './components/ToolInterface';
import { 
  IconDashboard, 
  IconArrowRight, 
  IconContact, 
  IconMail, 
  IconPhone,
  IconSend,
  IconCheck,
  IconInstagram,
  IconTikTok,
  IconYoutube,
  IconFacebook
} from './components/Icons';

interface SidebarItemProps {
  id: ToolId;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  id, 
  label, 
  icon, 
  active,
  onClick
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
    }`}
  >
    <div className={`transition-transform duration-200 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
      {icon}
    </div>
    <span className="font-medium">{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />}
  </button>
);

const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/30 overflow-hidden group">
       {/* Abstract grid/tech pattern overlay */}
       <div className="absolute inset-0 opacity-30 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%,transparent_100%)] bg-[length:10px_10px]" />
       <svg viewBox="0 0 24 24" className="w-6 h-6 text-white z-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
         <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
       </svg>
    </div>
    <div>
       <h1 className="text-xl font-bold text-white tracking-tight leading-none">NovaAI</h1>
       <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Multitool</span>
    </div>
  </div>
);

const ContactView = () => {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    age: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    // --- Validation ---
    if (!formData.name.trim() || !formData.city.trim() || !formData.age.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all fields.');
      return;
    }

    // --- WhatsApp Logic ---
    // Formatting the message for WhatsApp
    const waNumber = "923106126454";
    const waText = `*New Contact Request*%0a%0a*Name:* ${encodeURIComponent(formData.name)}%0a*City:* ${encodeURIComponent(formData.city)}%0a*Age:* ${encodeURIComponent(formData.age)}%0a*Message:* ${encodeURIComponent(formData.message)}`;
    const waUrl = `https://wa.me/${waNumber}?text=${waText}`;

    // Open WhatsApp in a new tab immediately
    window.open(waUrl, '_blank');

    // --- EmailJS Logic ---
    // Note: To make this work, replace placeholder strings with your actual EmailJS credentials
    // Sign up at https://www.emailjs.com/
    const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID"; 
    const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID"; 
    const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; 

    try {
      // @ts-ignore
      if (typeof window.emailjs !== 'undefined') {
        // @ts-ignore
        await window.emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            city: formData.city,
            age: formData.age,
            message: formData.message,
            to_email: 'devduoxx@gmail.com'
          },
          EMAILJS_PUBLIC_KEY
        );
        setStatus('success');
        setFormData({ name: '', city: '', age: '', message: '' });
      } else {
        console.warn('EmailJS SDK not loaded. Simulating success for demo.');
        // If testing without real EmailJS keys, we treat it as success after WhatsApp open
        setStatus('success');
        setFormData({ name: '', city: '', age: '', message: '' });
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      // Even if email fails, WhatsApp opened, so we might want to show partial success or error
      setStatus('error');
      setErrorMessage('WhatsApp opened, but email failed to send. Please check console.');
    }
  };

  const SOCIAL_LINKS = [
    { name: 'Instagram', icon: <IconInstagram className="w-5 h-5" />, url: 'https://instagram.com/devduoxx', color: 'hover:text-pink-500 hover:bg-pink-500/10' },
    { name: 'TikTok', icon: <IconTikTok className="w-5 h-5" />, url: 'https://tiktok.com/@devduoxx', color: 'hover:text-cyan-400 hover:bg-cyan-400/10' },
    { name: 'YouTube', icon: <IconYoutube className="w-5 h-5" />, url: 'https://youtube.com/@DevDuoX', color: 'hover:text-red-500 hover:bg-red-500/10' },
    { name: 'Facebook', icon: <IconFacebook className="w-5 h-5" />, url: 'https://www.facebook.com/share/17jjjFvmzV/', color: 'hover:text-blue-500 hover:bg-blue-500/10' },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-6 md:mt-10 animate-[fadeIn_0.5s_ease-out] pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Info & Branding */}
        <div className="space-y-8">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-300">
              Let's Connect
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Have a project idea, a bug report, or just want to say hi? 
              Fill out the form to reach <span className="text-indigo-400 font-semibold">DevDuoXx</span> directly.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
            {/* Decorative background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-500" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800/80 transition-colors border border-white/5">
                <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400">
                  <IconPhone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">WhatsApp / Phone</h3>
                  <p className="text-lg text-white font-medium tracking-wide">+92 310 6126454</p>
                  <p className="text-xs text-slate-400 mt-1">Available Mon-Fri, 9am - 10pm PKT</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800/80 transition-colors border border-white/5">
                <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                  <IconMail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address</h3>
                  <p className="text-lg text-white font-medium tracking-wide">devduoxx@gmail.com</p>
                  <p className="text-xs text-slate-400 mt-1">We usually respond within 24 hours.</p>
                </div>
              </div>
            </div>

            {/* Social Media Section inside Card */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Follow Us</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/50 border border-white/5 text-slate-400 transition-all duration-200 group/icon ${social.color}`}
                  >
                    <div className="mb-2 transition-transform group-hover/icon:scale-110 duration-200">
                      {social.icon}
                    </div>
                    <span className="text-[10px] font-semibold">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 relative shadow-2xl shadow-indigo-500/10">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
           <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>
           
           <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-slate-900/60 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-600 outline-none transition-all"
                />
              </div>

              {/* City & Age Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">City</label>
                  <input 
                    type="text" 
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="New York"
                    className="w-full bg-slate-900/60 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-600 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Age</label>
                  <input 
                    type="number" 
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="25"
                    className="w-full bg-slate-900/60 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-600 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Work / Details</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project or query..."
                  rows={4}
                  className="w-full bg-slate-900/60 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-600 outline-none resize-none transition-all"
                ></textarea>
              </div>

              {/* Status Messages */}
              {status === 'success' && (
                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2 animate-[fadeIn_0.3s_ease-out]">
                   <IconCheck className="w-4 h-4" /> Message sent successfully via WhatsApp!
                </div>
              )}
              {status === 'error' && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-[fadeIn_0.3s_ease-out]">
                   {errorMessage || 'Something went wrong. Please try again.'}
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={status === 'submitting'}
                className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-600/20 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <IconSend className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeToolId, setActiveToolId] = useState<ToolId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTool = TOOLS.find(t => t.id === activeToolId);

  // --- Components for Layout ---

  return (
    <div className="flex h-screen w-full relative font-sans">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[100px]" />
      </div>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-72 h-full glass-panel border-r border-white/5 z-20 relative">
        <div className="p-6">
          <div className="mb-10">
            <Logo />
          </div>
          
          <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-250px)] pr-2 custom-scrollbar">
            <SidebarItem 
              id="dashboard" 
              label="Dashboard" 
              icon={<IconDashboard className="w-5 h-5" />} 
              active={activeToolId === 'dashboard'} 
              onClick={() => {
                setActiveToolId('dashboard');
                setMobileMenuOpen(false);
              }}
            />
            
            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">AI Tools</p>
            </div>
            
            {TOOLS.map(tool => (
              <SidebarItem 
                key={tool.id} 
                id={tool.id} 
                label={tool.name} 
                icon={tool.icon} 
                active={activeToolId === tool.id} 
                onClick={() => {
                  setActiveToolId(tool.id);
                  setMobileMenuOpen(false);
                }}
              />
            ))}

            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Support</p>
            </div>
            <SidebarItem 
              id="contact" 
              label="Contact Support" 
              icon={<IconContact className="w-5 h-5" />} 
              active={activeToolId === 'contact'} 
              onClick={() => {
                setActiveToolId('contact');
                setMobileMenuOpen(false);
              }}
            />
          </div>
        </div>

        <div className="mt-auto p-6 border-t border-white/5 bg-slate-900/40">
           <div className="text-center">
             <p className="text-xs text-slate-500 mb-1">Powered By</p>
             <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">DevDuoXx</p>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto z-10 relative scroll-smooth">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 glass-panel border-b border-white/5 sticky top-0 z-30">
          <Logo />
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
          </button>
        </div>

        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/95 backdrop-blur-xl p-4 md:hidden overflow-y-auto">
             <div className="flex justify-end mb-4">
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
             </div>
             <div className="space-y-2">
                <SidebarItem 
                  id="dashboard" 
                  label="Dashboard" 
                  icon={<IconDashboard className="w-5 h-5" />} 
                  active={activeToolId === 'dashboard'}
                  onClick={() => {
                    setActiveToolId('dashboard');
                    setMobileMenuOpen(false);
                  }}
                />
                <div className="pt-2 pb-1 px-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">AI Tools</span>
                </div>
                {TOOLS.map(tool => (
                  <SidebarItem 
                    key={tool.id} 
                    id={tool.id} 
                    label={tool.name} 
                    icon={tool.icon} 
                    active={activeToolId === tool.id}
                    onClick={() => {
                      setActiveToolId(tool.id);
                      setMobileMenuOpen(false);
                    }}
                  />
                ))}
                <div className="pt-2 pb-1 px-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">Support</span>
                </div>
                <SidebarItem 
                  id="contact" 
                  label="Contact Support" 
                  icon={<IconContact className="w-5 h-5" />} 
                  active={activeToolId === 'contact'} 
                  onClick={() => {
                    setActiveToolId('contact');
                    setMobileMenuOpen(false);
                  }}
                />
             </div>
             
             <div className="mt-8 text-center border-t border-white/10 pt-6">
                <p className="text-xs text-slate-500">Powered By</p>
                <p className="text-sm font-bold text-indigo-400">DevDuoXx</p>
             </div>
          </div>
        )}

        {/* Dynamic Content View */}
        <div className="p-4 md:p-8 lg:p-12 min-h-full">
          {activeToolId === 'dashboard' ? (
            <div className="max-w-6xl mx-auto space-y-10 animate-[fadeIn_0.5s_ease-out]">
              <div className="space-y-4 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
                  Your All-in-One AI Workspace
                </h1>
                <p className="text-lg text-slate-400 max-w-2xl">
                  Code, business, study, and content creation tools powered by advanced AI. Select a tool to get started.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TOOLS.map(tool => (
                  <button
                    key={tool.id}
                    onClick={() => setActiveToolId(tool.id)}
                    className="group relative p-6 glass-panel rounded-2xl border border-white/5 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 text-left flex flex-col h-full"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 mb-4 shadow-lg">
                      {tool.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{tool.name}</h3>
                    <p className="text-slate-400 text-sm mb-6 flex-1">{tool.description}</p>
                    <div className="flex items-center text-sm font-medium text-indigo-400 group-hover:text-indigo-300">
                      Open Tool <IconArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-indigo-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </button>
                ))}
              </div>
            </div>
          ) : activeToolId === 'contact' ? (
            <ContactView />
          ) : (
            activeTool && <ToolInterface tool={activeTool} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;