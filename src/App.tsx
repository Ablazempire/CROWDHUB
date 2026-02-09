import React, { useState, useEffect, useRef } from 'react';
import { Shield, Users, TrendingUp, Zap, Mail, Lock, ArrowRight, BarChart3, Search, Instagram, Youtube, Twitter, Menu, X, CheckCircle, Volume2, VolumeX } from 'lucide-react';

// Extracted Data from User's CSV File
const BACKER_DATABASE = [
  { id: 1, campaign: "Phazon Wireless Earbuds", category: "Tech & Audio", backers: "9,353", raised: "$1,900,000", description: "Wireless earbuds guaranteed not to fall out." },
  { id: 2, campaign: "Luno Wear", category: "Fashion", backers: "4,364", raised: "$363,000", description: "Wood watches created by a grandfather & grandson team." },
  { id: 3, campaign: "The Ultimate American Jacket", category: "Apparel", backers: "1,066", raised: "$370,761", description: "Insulated with Bison Fiber for extreme warmth." },
  { id: 4, campaign: "Spice Cave", category: "Food", backers: "2,929", raised: "$187,173", description: "The First All-In-One Seasoning System." },
  { id: 5, campaign: "Basics Wallet", category: "Accessories", backers: "6,059", raised: "$171,000", description: "A pull-tab minimalist wallet with easy access." },
  { id: 6, campaign: "K11 Bumper", category: "Tech Accessories", backers: "4,608", raised: "$148,000", description: "Reimagining the bumper for your iPhone." },
  { id: 7, campaign: "YouTune", category: "Tech & Audio", backers: "2,154", raised: "$136,000", description: "Adjustable noise reduction filters." },
  { id: 8, campaign: "The Morph", category: "Fitness", backers: "739", raised: "$65,000", description: "Collapsible foam roller for mobility." },
  { id: 9, campaign: "Commit 30 Planner", category: "Productivity", backers: "5,100", raised: "$245,000", description: "Goal setting planner for better productivity." },
  { id: 10, campaign: "The Evolution Bra", category: "Fashion", backers: "12,400", raised: "$1,100,000", description: "Reversible, wire-free comfort bra." },
];

// Custom Premium Logo Component
const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current && isPlaying) {
        audioRef.current.play().catch(() => {
          console.log("Autoplay blocked. Waiting for user interaction...");
        });
      }
    };

    playAudio();

    const unlock = () => {
      if (audioRef.current && isPlaying) {
        audioRef.current.play().catch(() => { });
        window.removeEventListener('click', unlock);
        window.removeEventListener('touchstart', unlock);
      }
    };

    window.addEventListener('click', unlock);
    window.addEventListener('touchstart', unlock);

    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, [isPlaying]);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (!isPlaying) {
        audioRef.current.play().catch(e => console.error(e));
        setIsPlaying(true);
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-[150] flex items-center space-x-3 bg-white/80 backdrop-blur-md border border-brand-primary/30 p-2 rounded-full shadow-2xl animate-in slide-in-from-left-10 duration-700">
      <audio
        ref={audioRef}
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
        preload="auto"
      />
      <button
        onClick={toggleAudio}
        className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-brand-primary/20 group"
        title={isPlaying ? "Mute Ambience" : "Unmute Ambience"}
      >
        {!isPlaying ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 animate-pulse" />}
      </button>
      <div className="pr-4 overflow-hidden">
        <div className="text-[10px] font-mono text-brand-primary uppercase tracking-widest font-bold whitespace-nowrap overflow-hidden">
          {!isPlaying ? "Protocol: Muted" : "Ambience: Soft Corporate"}
        </div>
        <div className="flex space-x-1 mt-0.5">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`h-1 w-3 rounded-full transition-all duration-300 ${isPlaying ? 'bg-brand-primary animate-bounce' : 'bg-slate-200'}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

const HubLogo = ({ className = "h-8 w-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" className="opacity-20 translate-z-0" />
    <path d="M50 15V85M15 50H85" stroke="currentColor" strokeWidth="1" className="opacity-10" />
    <path d="M50 5L58 20H42L50 5Z" fill="#78BBFF" className="animate-pulse" />
    <path d="M25 75L50 35L75 75" stroke="#78BBFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="50" cy="35" r="4" fill="#78BBFF" className="animate-ping" />
    <path d="M35 55H65" stroke="white" strokeWidth="2" strokeLinecap="round" className="opacity-50" />
    <path d="M40 65H60" stroke="white" strokeWidth="2" strokeLinecap="round" className="opacity-30" />
  </svg>
);

const StepCard = ({ number, title, content, icon: Icon }: { number: string, title: string, content: string, icon: any }) => (
  <div className="relative p-8 bg-white border-l-4 border-brand-primary hover:bg-brand-ice transition-colors duration-300 group shadow-sm">
    <div className="absolute top-4 right-4 text-brand-primary opacity-20 font-mono text-6xl font-bold group-hover:opacity-10 transition-opacity">
      {number}
    </div>
    <div className="flex items-center space-x-3 mb-4">
      <Icon className="w-6 h-6 text-brand-primary" />
      <h3 className="text-xl font-bold text-brand-navy">{title}</h3>
    </div>
    <p className="text-slate-600 leading-relaxed">{content}</p>
  </div>
);

const SignUpForm = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-brand-ice border border-brand-primary/30 p-6 rounded-lg animate-in fade-in zoom-in-95 w-full max-w-sm">
        <div className="flex items-center space-x-2 text-brand-primary mb-2">
          <Shield className="w-5 h-5" />
          <span className="font-bold uppercase tracking-wider text-xs font-mono">Verification Required</span>
        </div>
        <p className="text-sm text-slate-600 mb-4 leading-relaxed font-medium">
          A security link has been dispatched to <span className="text-brand-primary font-mono">{email}</span>.
          Please confirm your identity to unlock the full database.
        </p>
        <div className="pt-4 border-t border-slate-100 text-xs text-slate-400">
          Direct Inquiry: <a href="mailto:ablazempire@gmail.com" className="text-brand-primary hover:border-b border-brand-primary font-bold">ablazempire@gmail.com</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 p-6 rounded-lg space-y-4 w-full max-w-sm shadow-xl">
      <div className="flex items-center justify-between mb-2">
        <span className="text-brand-primary font-mono text-xs uppercase tracking-widest font-bold">Database Access Protocol</span>
        <Zap className="w-4 h-4 text-brand-primary animate-pulse" />
      </div>
      <div className="space-y-4">
        <div className="relative group">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
          <input
            type="email"
            required
            placeholder="Work Email Address"
            className="w-full bg-slate-50 border border-slate-200 rounded px-10 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-primary transition-all placeholder:text-slate-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button className="w-full bg-brand-primary text-white font-bold py-3 rounded text-sm hover:bg-blue-400 transition-all transform active:scale-95 flex items-center justify-center space-x-2 shadow-lg shadow-brand-primary/10">
          <span>Request Access Credentials</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2">
        <span className="flex items-center"><Shield className="w-3 h-3 mr-1" /> 256-bit Encrypted</span>
        <a href="mailto:ablazempire@gmail.com" className="hover:text-brand-primary transition-colors flex items-center">
          <Mail className="w-2.5 h-2.5 mr-1" />
          Message Admin
        </a>
      </div>
    </form>
  );
};

const InvestorListModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const investorEmails = [
    "dav*****@gmail.com", "sar*****@gmail.com", "mic*****@gmail.com", "jes*****@gmail.com",
    "rob*****@gmail.com", "lin*****@gmail.com", "jam*****@gmail.com", "mar*****@gmail.com",
    "wil*****@gmail.com", "eli*****@gmail.com", "tho*****@gmail.com", "bar*****@gmail.com",
    "chr*****@gmail.com", "sus*****@gmail.com", "jos*****@gmail.com", "mar*****@gmail.com",
    "mat*****@gmail.com", "don*****@gmail.com", "anth*****@gmail.com", "pat*****@gmail.com"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">Verified Investor List</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 max-h-[400px] overflow-y-auto custom-scrollbar bg-brand-ice/50">
          <div className="grid grid-cols-1 gap-3">
            {investorEmails.map((email, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded group hover:border-brand-primary/50 transition-all">
                <span className="font-mono text-sm text-brand-navy">{email}</span>
                <div className="flex items-center space-x-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
                  <span className="text-[10px] font-bold text-brand-primary">ACTIVE</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <p className="text-xs text-slate-500 text-center italic mb-4">
            Displaying 20 verified entries of 110,482 total records.
          </p>
          <button
            onClick={onClose}
            className="w-full bg-brand-primary text-white font-bold py-3 rounded hover:bg-blue-400 transition-all"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};

const PartnerApplicationModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Users className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">Partner Application</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 bg-brand-ice/30">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-primary/30">
                <CheckCircle className="w-8 h-8 text-brand-primary" />
              </div>
              <h4 className="text-2xl font-heading font-bold text-brand-navy">Congratulations!</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Your application has been received. Our team will review your project and reach out to <span className="text-brand-primary font-mono font-bold">{email}</span> within 24 hours.
              </p>
              <div className="pt-6">
                <button
                  onClick={onClose}
                  className="w-full bg-brand-primary text-white font-bold py-3 rounded hover:bg-blue-400 transition-all shadow-lg shadow-brand-primary/20"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-slate-500 mb-6 font-medium">
                Join our elite network of innovators. Apply now to activate the performance-guaranteed ecosystem for your campaign.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Project Phase</label>
                  <select className="w-full bg-white border border-slate-200 rounded px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-primary transition-all">
                    <option>Pre-Launch (0-30 days)</option>
                    <option>Active Campaign</option>
                    <option>Scale-Up Phase</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-primary transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-primary text-white font-bold py-4 rounded text-sm hover:bg-blue-400 transition-all transform active:scale-95 shadow-lg shadow-brand-primary/20 mt-6"
                >
                  Submit Partnership Request
                </button>
              </div>
              <div className="text-center pt-4">
                <a href="mailto:ablazempire@gmail.com" className="text-[10px] text-slate-400 hover:text-brand-primary transition-colors flex items-center justify-center">
                  <Mail className="w-3 h-3 mr-1" />
                  Direct to ablazempire@gmail.com
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const PortfolioNewsletterModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">Investor Newsletter</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 bg-white">
          {submitted ? (
            <div className="text-center py-6 space-y-4 animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-primary/30">
                <Shield className="w-8 h-8 text-brand-primary" />
              </div>
              <h4 className="text-2xl font-heading font-bold text-brand-navy">Welcome to the Inner Circle</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                You've successfully subscribed. Exclusive early-access opportunities and sector-specific deal flow will now be delivered to <span className="text-brand-primary font-mono font-bold">{email}</span>.
              </p>
              <div className="pt-6">
                <button
                  onClick={onClose}
                  className="w-full bg-brand-primary text-white font-bold py-3 rounded hover:bg-blue-400 transition-all shadow-lg shadow-brand-primary/20"
                >
                  Close & Continue
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-brand-navy font-bold text-lg">Access Elite Deal Flow</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Join 110,482+ verified investors receiving weekly deep-dives into high-potential crowdfunding campaigns before they go viral.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Investment Interest</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Consumer Tech', 'Health & Wellness', 'Green Energy', 'FinTech'].map((sector) => (
                      <div key={sector} className="flex items-center space-x-2 bg-slate-50 border border-slate-200 p-2 rounded cursor-pointer hover:border-brand-primary/50 transition-colors">
                        <input type="checkbox" className="accent-brand-primary" />
                        <span className="text-[10px] text-brand-navy font-medium">{sector}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Preferred Email</label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
                    <input
                      type="email"
                      required
                      placeholder="investor@private-equity.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded pl-10 pr-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-primary transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-primary text-white font-bold py-4 rounded text-sm hover:bg-blue-400 transition-all transform active:scale-95 shadow-lg shadow-brand-primary/20"
                >
                  Activate Secure Subscription
                </button>
              </div>

              <p className="text-[10px] text-slate-400 text-center italic">
                By subscribing, you agree to receive private deal flow alerts. <br />
                Direct Inquiry: <a href="mailto:ablazempire@gmail.com" className="text-brand-primary font-bold hover:underline">ablazempire@gmail.com</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const PrivacyPolicyModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0A192F]/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-[#112240] border border-[#00C805]/30 rounded-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-[#233554] flex justify-between items-center bg-[#0d1b33]">
          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-[#00C805]" />
            <h3 className="text-xl font-bold text-white uppercase tracking-tight">Privacy Policy</h3>
          </div>
          <button onClick={onClose} className="text-[#8892b0] hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto custom-scrollbar bg-[#0A192F]/50 text-[#8892b0] space-y-6 text-sm leading-relaxed">
          <section>
            <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-xs">1. Data Collection</h4>
            <p>We collect information necessary to provide our crowdfunding services, including contact details, project information, and investment preferences. This data is provided voluntarily through our qualification surveys and sign-up forms.</p>
          </section>

          <section>
            <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-xs">2. Use of Information</h4>
            <p>Your data is used to match projects with verified investors, improve our ecosystem performance, and communicate critical campaign updates. We do not sell your personal data to third-party marketing firms.</p>
          </section>

          <section>
            <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-xs">3. Security Protocols</h4>
            <p>We implement industry-standard 256-bit encryption for all data transmissions. Our proprietary database is hosted in secure, isolated environments with strictly controlled access protocols (Role-Based Access Control).</p>
          </section>

          <section>
            <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-xs">4. Compliance</h4>
            <p>Crowdfunding Hub adheres to global data protection regulations. You have the right to request access to your data, correction of inaccuracies, or deletion from our active lists at any time.</p>
          </section>

          <section>
            <h4 className="text-white font-bold mb-2 uppercase tracking-wide text-xs">5. Contact Admin</h4>
            <p>For inquiries regarding your privacy or data handling, please contact our administration at <a href="mailto:ablazempire@gmail.com" className="text-[#00C805] font-bold">ablazempire@gmail.com</a>.</p>
          </section>
        </div>

        <div className="p-6 bg-[#0d1b33] border-t border-[#233554]">
          <button
            onClick={onClose}
            className="w-full bg-[#00C805] text-[#0A192F] font-bold py-3 rounded hover:bg-[#00b004] transition-all"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

const EscrowDetailsModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center space-x-3">
            <Lock className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">Escrow Protocols</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto custom-scrollbar bg-brand-ice/20 text-slate-600 space-y-6 text-sm leading-relaxed">
          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">1. Tier-1 Financial Custody</h4>
            <p>All project funds and marketing capital are held in AAA-rated institutional custody accounts. These funds are structurally isolated from Crowdfunding Hub's operational capital, ensuring maximum security and liquidity.</p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">2. Automated Disbursement Logic</h4>
            <p>Capital release is governed by predefined performance benchmarks. Our smart-contract layer ensures that funds are only disbursed when campaign KPIs are verified by independent third-party auditors.</p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">3. The 101% Guarantee Fulfillment</h4>
            <p>In the event that performance targets are not met, the escrow system is programmed to automatically initialize the 100% refund protocol, plus the additional 1% Inconvenience Pledge, directly to the partner's account.</p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">4. Multi-Signature Verification</h4>
            <p>No capital movement can occur without a Triple-Key authorization. This requires cryptographic clearance from the Project Lead, the internal Hub Compliance Auditor, and the designated Third-Party Escrow Officer.</p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">5. Compliance & Transparency</h4>
            <p>Real-time ledger access is provided to all active partners, offering total transparency into fund status and disbursement history. For specific inquiries, contact <a href="mailto:ablazempire@gmail.com" className="text-brand-primary font-bold hover:underline">ablazempire@gmail.com</a>.</p>
          </section>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full bg-brand-primary text-white font-bold py-3 rounded hover:bg-blue-400 transition-all shadow-lg shadow-brand-primary/10"
          >
            Acknowledge Protocols
          </button>
        </div>
      </div>
    </div>
  );
};

const GuaranteeTermsModal = ({
  isOpen,
  onClose,
  guaranteeStatus,
  onActivate
}: {
  isOpen: boolean,
  onClose: () => void,
  guaranteeStatus: 'none' | 'applied',
  onActivate: () => void
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">101% Guarantee Terms</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto custom-scrollbar bg-white text-slate-600 space-y-6 text-sm leading-relaxed">
          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">1. The Performance Pledge</h4>
            <p>Crowdfunding Hub guarantees that every qualified campaign will achieve its predefined Key Performance Indicators (KPIs) within the first 30 days of activation. If these benchmarks are missed, the Guarantee Protocol is triggered.</p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">2. 100% Fee Reversal</h4>
            <p>In the event of a performance failure, Crowdfunding Hub will issue a full 100% refund of all management and activation fees paid to date. This refund is processed within 5 business days via our automated escrow system.</p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">3. The 1% "Inconvenience Bonus"</h4>
            <p>We believe in skin in the game. Beyond the 100% refund, we pledge an additional 1% of your total campaign funding goal as a direct penalty payment from our own capital reserves. This is our "Certainty Tax."</p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">4. Qualification Criteria</h4>
            <p>To maintain the integrity of this guarantee, projects must pass our "Partnership Protocol" (Steps 1-3). This includes maintaining a minimum 4.2x ROAS potential and providing 4K visual assets as required by our algorithmic deployment. </p>
          </section>

          <section>
            <h4 className="text-brand-navy font-bold mb-2 uppercase tracking-wide text-xs">5. Dispute Resolution</h4>
            <p>Performance data is verified by independent, real-time analytics from Kickstarter, Indiegogo, and our proprietary tracking layer. All data is final and transparent, visible via your Partner Dashboard. </p>
          </section>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
          {guaranteeStatus === 'applied' ? (
            <div className="flex items-center justify-center space-x-3 text-brand-primary bg-brand-primary/10 p-3 rounded border border-brand-primary/30 animate-in fade-in zoom-in-95">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-xs font-bold uppercase tracking-widest font-mono">Automatic Refund Protocol Active</span>
            </div>
          ) : (
            <button
              onClick={onActivate}
              className="w-full bg-brand-primary text-white font-bold py-4 rounded text-sm hover:bg-blue-400 transition-all transform active:scale-95 shadow-lg shadow-brand-primary/20 flex items-center justify-center space-x-2"
            >
              <span>Activate Automatic 101% Refund</span>
              <Shield className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="w-full text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:text-brand-navy transition-colors"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};

const QualificationSurveyModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    raisedBefore: '',
    marketingBudget: '',
    assetsReady: '',
    industry: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else setSubmitted(true);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h4 className="text-brand-navy font-bold text-lg">Has your project launched before?</h4>
            <div className="grid grid-cols-1 gap-3">
              {['First time launch', 'Previously launched on Kickstarter/Indiegogo', 'Established brand moving to crowdfunding'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setFormData({ ...formData, raisedBefore: opt }); handleNext(); }}
                  className="w-full text-left p-4 bg-slate-50 border border-slate-200 rounded hover:border-brand-primary transition-all text-sm text-brand-navy font-medium"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 text-white">
            <h4 className="font-bold text-lg">Estimated Monthly Marketing Budget</h4>
            <div className="grid grid-cols-1 gap-3">
              {['Less than $5,000', '$5,000 - $20,000', '$20,000 - $100,000', '$100,000+'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setFormData({ ...formData, marketingBudget: opt }); handleNext(); }}
                  className="w-full text-left p-4 bg-[#0A192F] border border-[#233554] rounded hover:border-[#00C805] transition-all text-sm text-[#E6E6E6]"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 text-white">
            <h4 className="font-bold text-lg">Visual Asset Status</h4>
            <div className="grid grid-cols-1 gap-3">
              {['We have 4K video & professional photos', 'Assets are in production', 'We need help creating assets'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setFormData({ ...formData, assetsReady: opt }); handleNext(); }}
                  className="w-full text-left p-4 bg-[#0A192F] border border-[#233554] rounded hover:border-[#00C805] transition-all text-sm text-[#E6E6E6]"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <h4 className="font-bold text-lg text-brand-navy">Primary Industry</h4>
            <div className="grid grid-cols-2 gap-3">
              {['Consumer Tech', 'Fashion & Apparel', 'Health & Fitness', 'Home Innovation', 'Games', 'Other'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setFormData({ ...formData, industry: opt }); handleNext(); }}
                  className="w-full text-left p-4 bg-slate-50 border border-slate-200 rounded hover:border-brand-primary transition-all text-sm text-brand-navy font-medium"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center space-x-3">
            <Zap className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">Qualification Survey</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 bg-white min-h-[420px] flex flex-col justify-center">
          {submitted ? (
            <div className="text-center space-y-4 animate-in zoom-in-95">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-primary/30">
                <CheckCircle className="w-8 h-8 text-brand-primary" />
              </div>
              <h4 className="text-2xl font-bold text-brand-navy uppercase tracking-tight">Assessment Complete</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Your profile indicates a <span className="text-brand-primary font-bold">High Potential</span> match for the 101% Guarantee Protocol.
                Our strategy lead will review your data and contact you within 6 hours.
              </p>
              <button
                onClick={onClose}
                className="w-full bg-brand-primary text-white font-bold py-4 rounded mt-6 hover:bg-blue-400 transition-all uppercase tracking-widest text-xs shadow-lg shadow-brand-primary/20"
              >
                Return to Dashboard
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-brand-primary uppercase tracking-widest font-bold">Protocol Assessment: Part {step}/{totalSteps}</span>
                <div className="flex space-x-1.5">
                  {[...Array(totalSteps)].map((_, i) => (
                    <div key={i} className={`h-1 w-6 rounded-full transition-all duration-500 ${i + 1 <= step ? 'bg-brand-primary shadow-[0_0_8px_rgba(120,187,255,0.5)]' : 'bg-slate-100'}`}></div>
                  ))}
                </div>
              </div>
              {renderStep()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 bg-white/50 overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 px-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
      >
        <span className="text-brand-navy font-bold text-lg pr-8">{question}</span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full border border-brand-primary/30 flex items-center justify-center transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}>
          <Zap className={`w-4 h-4 text-brand-primary ${isOpen ? 'fill-brand-primary' : ''}`} />
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[300px] py-6 px-6 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-slate-500 leading-relaxed text-sm border-l-2 border-brand-primary/20 pl-4 font-medium">
          {answer}
        </p>
      </div>
    </div>
  );
};

const SubmitReviewModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(5);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    content: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-lg overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center space-x-3">
            <Zap className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">Submit Protocol Review</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 bg-white">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-in zoom-in-95">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-primary/30">
                <CheckCircle className="w-8 h-8 text-brand-primary" />
              </div>
              <h4 className="text-2xl font-bold text-brand-navy uppercase tracking-tight">Review Transmitted</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Thank you for contributing to the transparency layer. Your review has been sent for verification and will be visible to the community shortly.
              </p>
              <button
                onClick={onClose}
                className="w-full bg-brand-primary text-white font-bold py-4 rounded mt-6 hover:bg-blue-400 transition-all uppercase tracking-widest text-xs shadow-lg shadow-brand-primary/20"
              >
                Return to Dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-primary transition-all"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Ecosystem Role</label>
                    <select
                      className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-primary transition-all"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    >
                      <option>Project Creator</option>
                      <option>Verified Investor</option>
                      <option>Platform Visitor</option>
                      <option>Strategic Partner</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Protocol Rating</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`transition-all ${star <= rating ? 'text-brand-primary' : 'text-slate-200'}`}
                      >
                        <Zap className={`w-8 h-8 ${star <= rating ? 'fill-brand-primary' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-brand-primary uppercase tracking-widest mb-2 font-bold">Your Experience</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-primary transition-all resize-none shadow-inner"
                    placeholder="Describe your journey with the Hub's infrastructure..."
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  />
                </div>

                <div className="p-4 bg-brand-primary/5 rounded border border-brand-primary/10 flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-slate-500 leading-relaxed italic">
                    By submitting, you agree to have your review optionally verified against our on-chain ledger and Kickstarter/Indiegogo transaction records.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary text-white font-bold py-4 rounded text-sm hover:bg-blue-400 transition-all transform active:scale-95 shadow-lg shadow-brand-primary/20 uppercase tracking-widest"
              >
                Transmit Review
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const CaseStudiesModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const caseStudies = [
    {
      title: "The Bible Videogame: David",
      platform: "Kickstarter",
      url: "https://www.kickstarter.com/projects/1622773351/the-bible-videogame-david",
      icon: "🎮"
    },
    {
      title: "SBrick - Smart way to control all your LEGO® Creations",
      platform: "Kickstarter",
      url: "https://www.kickstarter.com/projects/sbrick/sbrick-smart-way-to-control-all-your-lego-creation/creator",
      icon: "🧱"
    },
    {
      title: "Ctrl+Alt+Del Comic Collections: Volume 2",
      platform: "Kickstarter",
      url: "https://www.kickstarter.com/projects/ctrlaltdel/cad-volume-2/creator",
      icon: "📚"
    },
    {
      title: "ORION PRELUDE & GUARDIANS OF ORION",
      platform: "Kickstarter",
      url: "https://www.kickstarter.com/projects/orionprelude/orion-prelude/creator",
      icon: "🔫"
    },
    {
      title: "Sheol 2.0 - Midnight Odyssey",
      platform: "Gamefound",
      url: "https://gamefound.com/en/projects/lunar-oak-studio/sheol-20---midnight-odyssey?ref=source-indiegogo-explore",
      icon: "🕯️"
    },
    {
      title: "Small Time Heroes Reprint and Expansion [Solo Game of The Month]",
      platform: "Gamefound",
      url: "https://gamefound.com/en/projects/gabe-barrett/small-time-heroes-reprint-and-expansion-solo-game-of-the-month?ref=source-indiegogo-explore-filtered",
      icon: "🃏"
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative bg-white border border-brand-primary/30 rounded-xl w-full max-w-3xl overflow-hidden animate-in zoom-in-95 duration-300 shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-5 h-5 text-brand-primary" />
            <h3 className="text-xl font-bold text-brand-navy uppercase tracking-tight">Success Case Studies</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-brand-navy transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto custom-scrollbar bg-slate-50/50">
          <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
            A glimpse into the diverse portfolio of campaigns that have utilized our infrastructure to achieve and exceed their funding goals.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {caseStudies.map((study, idx) => (
              <a
                key={idx}
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-slate-200 p-5 rounded-lg hover:border-brand-primary hover:shadow-xl hover:shadow-brand-primary/5 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 blur-2xl group-hover:bg-brand-primary/10 -z-10 transition-all"></div>
                <div className="text-3xl mb-4">{study.icon}</div>
                <h4 className="text-brand-navy font-bold mb-2 group-hover:text-brand-primary transition-colors line-clamp-2">{study.title}</h4>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-[10px] font-mono text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-2 py-1 rounded border border-brand-primary/20 font-bold">
                    {study.platform}
                  </span>
                  <div className="flex items-center text-xs text-slate-400 group-hover:text-brand-navy transition-colors font-bold">
                    <span>View Project</span>
                    <ArrowRight className="w-3 h-3 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="p-6 bg-[#0d1b33] border-t border-[#233554]">
          <button
            onClick={onClose}
            className="w-full bg-[#0A192F] border border-[#00C805]/30 text-[#00C805] font-bold py-3 rounded hover:bg-[#00C805] hover:text-[#0A192F] transition-all uppercase tracking-widest text-xs"
          >
            Close Portfolio
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [isInvestorModalOpen, setIsInvestorModalOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [isNewsletterModalOpen, setIsNewsletterModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isEscrowModalOpen, setIsEscrowModalOpen] = useState(false);
  const [isGuaranteeModalOpen, setIsGuaranteeModalOpen] = useState(false);
  const [isSurveyModalOpen, setIsSurveyModalOpen] = useState(false);
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [isCaseStudiesModalOpen, setIsCaseStudiesModalOpen] = useState(false);
  const [guaranteeStatus, setGuaranteeStatus] = useState<'none' | 'applied'>('none');
  const [showGuaranteeNotification, setShowGuaranteeNotification] = useState(false);

  const handleActivateGuarantee = () => {
    setGuaranteeStatus('applied');
    setShowGuaranteeNotification(true);
    // Auto-hide notification after 5 seconds
    setTimeout(() => setShowGuaranteeNotification(false), 5000);
  };

  // Simulated live ticker effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % BACKER_DATABASE.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Scroll handler to avoid URL hashes
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close mobile menu if open
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-obs');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-brand-ice text-brand-navy font-sans selection:bg-brand-primary selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@400;600;700&display=swap');
        .font-heading { font-family: 'Playfair Display', serif; }
        .font-mono-numbers { font-variant-numeric: tabular-nums; }
        .animate-spin-slow { animation: spin 20s linear infinite; }
        .animate-spin-reverse-slow { animation: spin 25s linear reverse infinite; }
        @keyframes spin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
      `}</style>

      <div className="fixed inset-0 bg-brand-ice -z-20 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/10 blur-[120px] rounded-full animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-lavender/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '-3s' }}></div>
      </div>

      <InvestorListModal
        isOpen={isInvestorModalOpen}
        onClose={() => setIsInvestorModalOpen(false)}
      />

      <PartnerApplicationModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
      />

      <PortfolioNewsletterModal
        isOpen={isNewsletterModalOpen}
        onClose={() => setIsNewsletterModalOpen(false)}
      />

      <PrivacyPolicyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />

      <EscrowDetailsModal
        isOpen={isEscrowModalOpen}
        onClose={() => setIsEscrowModalOpen(false)}
      />

      <GuaranteeTermsModal
        isOpen={isGuaranteeModalOpen}
        onClose={() => setIsGuaranteeModalOpen(false)}
        guaranteeStatus={guaranteeStatus}
        onActivate={handleActivateGuarantee}
      />

      <QualificationSurveyModal
        isOpen={isSurveyModalOpen}
        onClose={() => setIsSurveyModalOpen(false)}
      />

      {/* Success Notification Toast */}
      {showGuaranteeNotification && (
        <div className="fixed bottom-8 right-8 z-[150] animate-in slide-in-from-right-10 fade-in duration-500">
          <div className="bg-[#112240] border border-[#00C805] p-5 rounded-lg shadow-[0_0_30px_rgba(0,200,5,0.15)] max-w-sm">
            <div className="flex items-start space-x-4">
              <div className="bg-[#00C805]/20 p-2 rounded">
                <Mail className="w-5 h-5 text-[#00C805] animate-bounce" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-1">Protocol Activated</h4>
                <p className="text-[#8892b0] text-[11px] leading-relaxed">
                  The 101% Guarantee is now active. A confirmation certificate and legal binding document has been dispatched to your registered email.
                </p>
                <div className="mt-3 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00C805] animate-pulse"></span>
                  <span className="text-[10px] font-mono text-[#00C805] uppercase font-bold tracking-tighter">Identity Verified</span>
                </div>
              </div>
              <button onClick={() => setShowGuaranteeNotification(false)} className="text-[#8892b0] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <AudioPlayer />
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-brand-navy/95 backdrop-blur-md border-b border-white/10 transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-primary/20 blur-lg rounded-full group-hover:bg-brand-primary/40 transition-all"></div>
                <HubLogo className="h-10 w-10 relative z-10 transform group-hover:scale-110 transition-transform duration-500 text-brand-primary" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white flex flex-col leading-tight">
                CROWDFUNDING <span className="text-brand-primary">HUB FOR ALL</span>
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('strategy')}
                className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors relative group"
              >
                The Method
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('database')}
                className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors relative group"
              >
                110K Database
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('guarantee')}
                className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors relative group"
              >
                101% Guarantee
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors relative group"
              >
                About Us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors relative group"
              >
                Trust FAQ
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full"></span>
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#E6E6E6]">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 reveal-obs">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 animate-glow">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
              <span className="text-brand-primary text-xs font-mono tracking-widest uppercase">System Status: Active</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight text-brand-navy">
              The Standard <br />
              of <span className="text-brand-primary">Certainty.</span>
            </h1>

            <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
              We don’t just "run ads." We activate an elite ecosystem. Plug your project into our proprietary network of 110,000+ Vetted Investors.
            </p>

            <div className="bg-white border border-slate-200 p-4 rounded max-w-md shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-brand-primary font-mono text-xs uppercase">Live Metrics</span>
                <span className="text-slate-400 text-xs">Updated 2m ago</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-brand-navy font-mono-numbers">101%</div>
                  <div className="text-xs text-slate-500">Refund Guarantee</div>
                </div>
                <div className="h-8 w-px bg-slate-200"></div>
                <div>
                  <div className="text-2xl font-bold text-brand-navy font-mono-numbers">110,482</div>
                  <div className="text-xs text-slate-500">Active Investors</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setIsSurveyModalOpen(true)}
                className="px-8 py-4 bg-brand-primary text-white font-bold text-lg hover:bg-blue-400 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-brand-primary/20"
              >
                <span>Begin Qualification Survey</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsCaseStudiesModalOpen(true)}
                className="px-8 py-4 border border-brand-navy/20 text-brand-navy font-medium hover:border-brand-navy transition-all"
              >
                View Case Studies
              </button>
            </div>
          </div>

          {/* Ecosystem Visual */}
          <div className="relative hidden lg:block">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-[#233554] rounded-full opacity-30 animate-spin-slow"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-[#233554] rounded-full opacity-50 animate-spin-reverse-slow"></div>

            <div className="relative z-10 grid grid-cols-2 gap-4">
              {/* Animated Card 1 */}
              <div className="bg-[#112240]/80 backdrop-blur border border-[#00C805]/30 p-6 rounded-lg translate-y-8 animate-float shadow-xl shadow-[#00C805]/5">
                <Youtube className="w-8 h-8 text-red-500 mb-4" />
                <div className="text-lg font-bold text-white">Review Network</div>
                <div className="text-sm text-[#8892b0]">Unboxings deployed to 4.2M combined subs</div>
              </div>

              {/* Animated Card 2 */}
              <div className="bg-[#112240]/80 backdrop-blur border border-[#00C805]/30 p-6 rounded-lg -translate-y-4 animate-float shadow-xl shadow-[#00C805]/5" style={{ animationDelay: '-2s' }}>
                <Twitter className="w-8 h-8 text-blue-400 mb-4" />
                <div className="text-lg font-bold text-white">Viral Threads</div>
                <div className="text-sm text-[#8892b0]">High-velocity innovation alerts</div>
              </div>

              {/* Animated Card 3 */}
              <div className="bg-[#112240]/80 backdrop-blur border border-[#00C805]/30 p-6 rounded-lg translate-x-4 animate-float shadow-xl shadow-[#00C805]/5" style={{ animationDelay: '-4s' }}>
                <Mail className="w-8 h-8 text-[#00C805] mb-4" />
                <div className="text-lg font-bold text-white">Direct Access</div>
                <div className="text-sm text-[#8892b0]">Surgical deployment to THE INVESTORS LISTS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Data Ticker */}
      <div className="border-y border-[#233554] bg-[#112240] py-3 overflow-hidden">
        <div className="flex items-center space-x-12 animate-marquee whitespace-nowrap px-4">
          <div className="flex items-center space-x-2 text-[#8892b0] text-sm font-mono">
            <span className="w-2 h-2 rounded-full bg-[#00C805]"></span>
            <span>LATEST FUNDING:</span>
            <span className="text-white">{BACKER_DATABASE[tickerIndex].campaign} — {BACKER_DATABASE[tickerIndex].raised}</span>
          </div>
          <div className="flex items-center space-x-2 text-[#8892b0] text-sm font-mono">
            <span>|</span>
            <span>ACTIVE CAMPAIGNS: 12</span>
            <span>|</span>
            <span>AVG ROI: 4.2x</span>
            <span>|</span>
            <span>TOTAL RAISED: $42M+</span>
          </div>
        </div>
      </div>

      {/* The 110K Database Section */}
      <section id="database" className="py-24 bg-brand-ice relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 md:flex md:items-start md:justify-between space-y-8 md:space-y-0 reveal-obs">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">
                Data-Backed <span className="text-brand-primary">Infrastructure</span>
              </h2>
              <p className="text-slate-600 text-lg">
                We don't guess. We deploy. This is a live view of the campaigns powered by our specific audience segments.
              </p>
            </div>
            <SignUpForm />
          </div>

          {/* Database UI */}
          <div className="bg-[#112240] rounded-lg border border-[#233554] overflow-hidden shadow-2xl">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 border-b border-[#233554] bg-[#0d1b33]">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex items-center space-x-2 bg-[#0A192F] px-3 py-1.5 rounded border border-[#233554] w-64">
                <Search className="w-4 h-4 text-[#8892b0]" />
                <input type="text" placeholder="Search database..." className="bg-transparent border-none text-sm text-white focus:outline-none w-full" disabled />
              </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 p-4 border-b border-[#233554] bg-[#0f203c] text-xs font-mono text-[#8892b0] uppercase tracking-wider">
              <div className="col-span-4">Campaign Name</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-2 text-right">Backers</div>
              <div className="col-span-2 text-right">Funds Raised</div>
              <div className="col-span-2 text-center">Status</div>
            </div>

            {/* Table Body */}
            <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
              {BACKER_DATABASE.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-4 p-4 border-b border-[#233554] hover:bg-[#172a4d] transition-colors items-center group">
                  <div className="col-span-4">
                    <div className="font-medium text-white group-hover:text-[#00C805] transition-colors">{item.campaign}</div>
                    <div className="text-xs text-[#8892b0] truncate">{item.description}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="px-2 py-1 rounded bg-[#233554] text-xs text-[#E6E6E6]">{item.category}</span>
                  </div>
                  <div className="col-span-2 text-right font-mono-numbers text-[#E6E6E6]">{item.backers}</div>
                  <div className="col-span-2 text-right font-mono-numbers text-[#00C805] font-bold">{item.raised}</div>
                  <div className="col-span-2 text-center">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-900 text-green-300">
                      Funded
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Table Footer */}
            <div className="p-3 bg-[#0d1b33] border-t border-[#233554] flex justify-between items-center text-xs text-[#8892b0]">
              <span>Showing top 10 of 110,482 records</span>
              <div className="flex items-center space-x-4">
                <span>Data Source: 110KLISTS.csv</span>
                <span className="text-[#00C805]">● Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Omni-Channel Strategy */}
      <section id="method" className="py-24 bg-brand-navy relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-obs">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              The "Fractured Strategy" <br />
              <span className="text-brand-primary">Omni-Channel Strike</span>
            </h2>
            <p className="text-white/70">
              Your launch isn't just a post; it's a coordinated event. We fracture your narrative across platforms to capture attention where it lives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Deep-Dive Card */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-brand-primary transition-all duration-300 flex flex-col h-full reveal-obs shadow-xl hover:shadow-brand-primary/5">
              <Youtube className="w-10 h-10 text-red-500 mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">Deep-Dive Video</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">Long-form unboxings via our partner creator network. We build the logic for the purchase.</p>
              <div className="mt-auto space-y-3">
                <a href="https://www.youtube.com/crowdcrux" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-brand-navy rounded border border-white/10 hover:border-brand-primary group/link transition-all">
                  <span className="text-xs font-bold text-white">Salvador Briggman</span>
                  <div className="flex items-center space-x-1 px-2 py-0.5 bg-brand-primary/10 rounded-full border border-brand-primary/20">
                    <CheckCircle className="w-3 h-3 text-brand-primary" />
                    <span className="text-[10px] text-brand-primary font-bold uppercase tracking-tighter">Certified</span>
                  </div>
                </a>
              </div>
            </div>
            {/* Innovation Alerts Card */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-brand-primary transition-all duration-300 flex flex-col h-full">
              <Twitter className="w-10 h-10 text-blue-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">Innovation Alerts</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">High-velocity X threads breaking down your tech specs for the early adopter crowd.</p>
              <div className="mt-auto space-y-3">
                <a href="https://x.com/crowdfunderuk" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-brand-navy rounded border border-white/10 hover:border-brand-primary group/link transition-all">
                  <span className="text-xs font-bold text-white">@crowdfunderuk</span>
                  <div className="flex items-center space-x-1 px-2 py-0.5 bg-brand-primary/10 rounded-full border border-brand-primary/20">
                    <CheckCircle className="w-3 h-3 text-brand-primary" />
                    <span className="text-[10px] text-brand-primary font-bold uppercase tracking-tighter">Certified</span>
                  </div>
                </a>
              </div>
            </div>
            {/* Virtual Lifestyle Card */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-brand-primary transition-all duration-300 flex flex-col h-full">
              <Instagram className="w-10 h-10 text-pink-500 mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">Visual Lifestyle</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">Aesthetic galleries and Reels that create FOMO and brand desire.</p>
            </div>

            {/* The Investors Lists Card */}
            <div
              onClick={() => setIsInvestorModalOpen(true)}
              className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-brand-primary/30 hover:border-brand-primary transition-all duration-300 flex flex-col h-full cursor-pointer group/card shadow-2xl shadow-brand-primary/10"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setIsInvestorModalOpen(true)}
            >
              <Mail className="w-10 h-10 text-brand-primary mb-6" />
              <h3 className="text-xl font-bold text-white mb-2 group-hover/card:text-brand-primary transition-colors">THE INVESTORS LISTS</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">Direct inbox access to the backers of Phazon, Luno, and Basics Wallet.</p>
              <div className="mt-auto">
                <div className="inline-flex px-3 py-1 bg-brand-primary text-brand-navy rounded text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover/card:opacity-100 transition-all transform translate-y-2 group-hover/card:translate-y-0">
                  VIEW FULL LIST
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualification Stepper */}
      <section className="py-24 bg-[#0A192F] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="reveal-obs">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                The "Tick the Boxes" <br />
                <span className="text-[#00C805]">Partnership Protocol</span>
              </h2>
              <p className="text-[#8892b0] mb-8 text-lg">
                We do not work with everyone. To activate the 101% Guarantee, we require a commitment to excellence.
              </p>

              <div className="bg-[#112240] p-6 rounded border border-[#233554] animate-glow">
                <div className="flex items-start space-x-4">
                  <Shield className="w-8 h-8 text-[#00C805] flex-shrink-0 animate-pulse" />
                  <div>
                    <h4 className="text-white font-bold text-lg mb-2">The 101% Guarantee</h4>
                    <p className="text-[#8892b0] text-sm mb-4">
                      If we don't hit your pre-launch KPIs, we refund 100% of our fee plus a 1% "Inconvenience Pledge" of your campaign goal—paid out of our pocket.
                    </p>
                    <button
                      onClick={() => setIsGuaranteeModalOpen(true)}
                      className="text-[#00C805] text-sm font-bold border-b border-[#00C805] pb-0.5 hover:text-white transition-colors"
                    >
                      Review Legal Terms
                    </button>

                    <div className="mt-6">
                      {guaranteeStatus === 'applied' ? (
                        <div className="flex items-center space-x-3 text-[#00C805] bg-[#00C805]/10 p-4 rounded border border-[#00C805]/30 animate-in fade-in zoom-in-95 shadow-lg shadow-[#00C805]/5">
                          <CheckCircle className="w-6 h-6 flex-shrink-0" />
                          <div>
                            <div className="text-xs font-bold uppercase tracking-widest font-mono">Protocol Active</div>
                            <div className="text-[10px] opacity-70">Automatic 101% Refund Enabled</div>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={handleActivateGuarantee}
                          className="w-full bg-brand-primary text-white font-bold py-3 rounded text-sm hover:bg-blue-400 transition-all transform active:scale-95 flex items-center justify-center space-x-2 shadow-lg shadow-brand-primary/20 group/btn"
                        >
                          <span>Activate Automatic Refund Protocol</span>
                          <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="reveal-obs delay-100">
                <StepCard
                  number="01"
                  title="Capital Commitment"
                  content="Demonstrable proof of marketing capital to sustain the ad velocity required for the algorithm."
                  icon={TrendingUp}
                />
              </div>
              <div className="reveal-obs delay-200">
                <StepCard
                  number="02"
                  title="Visual Fuel Supply"
                  content="Delivery of 4K video assets, high-res photography, and prototype units for our creator network."
                  icon={Zap}
                />
              </div>
              <div className="reveal-obs delay-300">
                <StepCard
                  number="03"
                  title="Binary Benchmarks"
                  content="Agreement to strict CPA (Cost Per Acquisition) targets. If we miss, the guarantee triggers."
                  icon={BarChart3}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Verification & Reviews Section */}
      <section id="reviews" className="py-24 bg-brand-ice relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-obs">
            <h2 className="text-sm font-mono text-brand-primary uppercase tracking-[0.3em] mb-4 font-bold">Ecosystem Feedback</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
              Voices of <span className="text-brand-primary">Innovation</span>
            </h3>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium">
              Our infrastructure is built on successful partnerships. Hear from the three pillars of our ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Creator Review */}
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:border-brand-primary/50 transition-all reveal-obs shadow-sm">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => <Zap key={i} className="w-4 h-4 text-brand-primary fill-brand-primary" />)}
              </div>
              <p className="text-slate-700 text-lg italic mb-8 leading-relaxed">
                "We were nervous about the marketing spend until we activated the 101% Protocol. It changed our internal culture—knowing the Hub had skin in the game allowed us to focus entirely on production."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary">ML</div>
                <div>
                  <div className="text-brand-navy font-bold text-sm">Marcus L.</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">CREATOR: PHAZON EARBUDS</div>
                </div>
              </div>
            </div>

            {/* Investor Review */}
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:border-brand-primary/50 transition-all reveal-obs delay-100 shadow-sm">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => <Zap key={i} className="w-4 h-4 text-brand-primary fill-brand-primary" />)}
              </div>
              <p className="text-slate-700 text-lg italic mb-8 leading-relaxed">
                "The verified deal flow is unlike any other platform. I'm not looking at pitch decks; I'm looking at data-backed innovation that the Hub has already qualified. It's my primary source for Series A pipeline."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary">SR</div>
                <div>
                  <div className="text-brand-navy font-bold text-sm">Sarah R.</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">VERIFIED INVESTOR (ID: #4829)</div>
                </div>
              </div>
            </div>

            {/* Partner/Visitor Review */}
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:border-brand-primary/50 transition-all reveal-obs delay-200 shadow-sm">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => <Zap key={i} className="w-4 h-4 text-brand-primary fill-brand-primary" />)}
              </div>
              <p className="text-slate-700 text-lg italic mb-8 leading-relaxed">
                "Crowdfunding Hub for All isn't just an agency; it's a transparency layer. The Escrow protocols and real-time ledger access should be the industry standard for all crowdfunding."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary">JT</div>
                <div>
                  <div className="text-brand-navy font-bold text-sm">James T.</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">ECOSYSTEM PARTNER</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-center">
            <div className="p-1 rounded-full bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent w-full max-w-md mb-8"></div>
            <p className="text-slate-500 text-sm mb-6 font-mono tracking-widest uppercase">Zero Negative Protocols Reported in 24 Months</p>
            <button
              onClick={() => setIsReviewFormOpen(true)}
              className="px-10 py-4 bg-white text-brand-navy border border-slate-200 font-bold text-xs uppercase tracking-[0.2em] hover:border-brand-primary hover:text-brand-primary transition-all group flex items-center space-x-3 shadow-sm"
            >
              <span>Verify & Share Your Experience</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-brand-navy text-white relative overflow-hidden">
        {/* Abstract Background Visualization */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <defs>
              <radialGradient id="mapGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="#78BBFF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#78BBFF" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Simulated Heatmap Points */}
            {[...Array(50)].map((_, i) => (
              <circle
                key={i}
                cx={Math.random() * 400}
                cy={Math.random() * 400}
                r={Math.random() * 4 + 1}
                fill="#78BBFF"
                className="animate-pulse"
                style={{ animationDelay: `${Math.random() * 5}s` }}
              />
            ))}
            <path
              d="M50 200 Q 100 150 200 200 T 350 200"
              stroke="#78BBFF"
              strokeWidth="0.5"
              fill="none"
              strokeDasharray="5,5"
              className="opacity-20"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8 reveal-obs">
              <div>
                <h2 className="text-sm font-mono text-brand-primary uppercase tracking-[0.3em] mb-4">Our Origin</h2>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight">
                  The Science of <br />
                  <span className="text-brand-primary">Certainty.</span>
                </h3>
              </div>

              <div className="space-y-6 text-white/70 leading-relaxed">
                <div className="bg-white/5 backdrop-blur-md p-6 rounded border-l-2 border-brand-primary/50">
                  <h4 className="text-white font-bold mb-2">The Problem with "Hope-Based" Marketing</h4>
                  <p>
                    Most crowdfunding agencies operate on "hope." They hope the algorithm is in a good mood. They hope your creative resonates.
                    At Crowdfunding Hub for All, we realized that "hope" is a dangerous strategy when your capital is on the line.
                  </p>
                </div>

                <p>
                  We didn't set out to be another agency. We set out to build a <strong>predictable engine for success</strong>.
                  Our method moves away from "marketing talk" and toward "infrastructure."
                </p>

                <div>
                  <h4 className="text-white font-bold mb-4 flex items-center">
                    <Users className="w-5 h-5 mr-3 text-brand-primary" />
                    How We Built the 100K Investor Community
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 mr-3 flex-shrink-0" />
                      <div>
                        <span className="text-white font-medium">Vetted History:</span> Every member of our community has backed at least three projects in the last 24 months.
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 mr-3 flex-shrink-0" />
                      <div>
                        <span className="text-white font-medium">Diversified Interests:</span> Our database is segmented by category, from high-tech hardware to premium tabletop gaming.
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 mr-3 flex-shrink-0" />
                      <div>
                        <span className="text-white font-medium">Direct Access:</span> We introduce your project to a warm room of people who have a documented history of supporting innovation.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-12 reveal-obs delay-200">
              <div className="space-y-6 text-white/70">
                <div>
                  <h4 className="text-white font-bold mb-2">The Birth of the "101% Guarantee"</h4>
                  <p className="mb-4">
                    We developed the <strong>Fractured Campaign Strategy</strong>—a method of diversifying marketing spend across multiple high-intent channels to ensure
                    that no single algorithm change could sink a launch.
                  </p>
                  <p>
                    Our 101% Refundable Marketing framework exists because we believe that if we don't deliver, we don't deserve to be paid.
                    In fact, we believe we should compensate you for the time lost.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded border border-white/10">
                    <div className="text-2xl font-bold text-white mb-1">Zero-Risk</div>
                    <div className="text-xs uppercase tracking-wider text-brand-primary">Innovation Goal</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded border border-white/10">
                    <div className="text-2xl font-bold text-white mb-1">Day 1</div>
                    <div className="text-xs uppercase tracking-wider text-brand-primary">Funding Target</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-xs font-mono">Why the name "Hub for All"?</h4>
                  <p className="text-sm">
                    Because we believe every high-caliber project deserves a fair shot. We aren't just a hub for marketing;
                    we are the hub where <strong>Creators meet Capital</strong>.
                  </p>
                </div>

                {/* Founder's Note */}
                <div className="bg-white/5 backdrop-blur-lg p-8 rounded-xl border border-brand-primary/20 shadow-2xl relative mt-8">
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-primary items-center justify-center flex rounded-lg">
                    <Mail className="w-6 h-6 text-brand-navy" />
                  </div>
                  <h4 className="text-xl font-heading font-bold text-white mb-4 italic">A Founder's Note</h4>
                  <p className="text-sm italic leading-relaxed mb-6">
                    "When we put the 1% Pledge on the line, we aren't just making a marketing promise. We are putting our personal reputation
                    at the center of your success. If we don't hit your KPIs, our fee is gone, and our capital is yours. That is the standard of
                    certainty we demand of ourselves."
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-primary to-blue-400 p-0.5">
                      <div className="w-full h-full rounded-full bg-brand-navy flex items-center justify-center">
                        <Users className="w-6 h-6 text-brand-primary" />
                      </div>
                    </div>
                    <div>
                      <div className="text-white font-bold font-mono text-sm tracking-wide">SAMUEL ABLAZE</div>
                      <div className="text-[10px] text-brand-primary font-bold uppercase tracking-widest">FOUNDER & CEO</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Transparency FAQ Section */}
      <section id="faq" className="py-24 bg-brand-ice relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-obs">
            <h2 className="text-sm font-mono text-brand-primary uppercase tracking-[0.3em] mb-4 font-bold">Verification Layer</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-6">
              Trust & <span className="text-brand-primary">Transparency</span> FAQ
            </h3>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium">
              We understand the skepticism. Traditional agencies don't offer guarantees because they don't own the infrastructure. We do.
            </p>
          </div>

          <div className="space-y-4 reveal-obs">
            <FAQItem
              question="How can you afford to pay a 1% penalty out of your own pocket?"
              answer="Simple economics: We only accept 4% of the projects that apply. Our 'Partnership Protocol' ensures we only back winning horse. The 1% penalty isn't a cost to us; it's our skin-in-the-game that ensures our strategy leads never get lazy. Our historical success rate makes this fundable."
            />
            <FAQItem
              question="Is the 101% Guarantee legally binding?"
              answer="Absolutely. Upon partnership activation, we issue a cryptographic certificate of coverage. The funds for your potential refund (and the 1% pledge) are structurally cordoned off in the Escrow accounts you reviewed earlier. It is not a pinky-promise; it is a financial instrument."
            />
            <FAQItem
              question="Wait, you actually refund 100% AND pay 1% extra?"
              answer="Yes. We call it our 'Certainty Tax.' If we consume 30 days of your campaign life and miss the targets, we owe you for that lost time. We believe the biggest risk to a creator is time, not just money."
            />
            <FAQItem
              question="How do you verify the 110,000 investors aren't just 'email leads'?"
              answer="Our community is built on transaction data, not sign-up forms. Every member of the list has a verified backer history on Kickstarter or Indiegogo. We track backer IDs and historical check-outs to ensure high-intent deployment."
            />
            <FAQItem
              question="What's the catch? Are there hidden performance fees?"
              answer="No hidden fees. We operate on a 'Flat Activation Fee' + 'Performance Bonus' structure. You know exactly what you pay Day 1, and you know exactly what the performance targets are. If we don't hit them, the activation fee returns to you with the 1% bonus."
            />
          </div>

          <div className="mt-16 p-8 bg-white rounded-lg border border-slate-200 text-center reveal-obs shadow-lg shadow-brand-primary/5">
            <h4 className="text-brand-navy font-bold mb-2">Still Skeptical?</h4>
            <p className="text-sm text-slate-500 mb-6 italic">Request a live demo of our Investor List segmentation and historical ROI data.</p>
            <button
              onClick={() => setIsPartnerModalOpen(true)}
              className="px-8 py-3 bg-brand-navy text-white font-bold text-xs uppercase tracking-widest hover:bg-brand-primary transition-all shadow-lg shadow-brand-navy/10"
            >
              Request Infrastructure Audit
            </button>
          </div>
        </div>
      </section>

      <CaseStudiesModal
        isOpen={isCaseStudiesModalOpen}
        onClose={() => setIsCaseStudiesModalOpen(false)}
      />

      <SubmitReviewModal
        isOpen={isReviewFormOpen}
        onClose={() => setIsReviewFormOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-brand-navy border-t border-white/10 pt-16 pb-8 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6 group cursor-pointer w-fit">
                <HubLogo className="h-8 w-8 text-brand-primary" />
                <span className="font-heading font-bold text-xl text-white flex flex-col leading-tight">
                  CROWDFUNDING <span className="text-brand-primary">HUB FOR ALL</span>
                </span>
              </div>
              <p className="text-white/60 max-w-sm">
                The industry's first performance-guaranteed ecosystem. Powered by data, driven by results.
              </p>
              <div className="mt-8">
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-xs font-bold text-brand-primary uppercase tracking-widest border-b border-brand-primary/30 hover:border-brand-primary transition-all"
                >
                  LEARN OUR HISTORY
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Ecosystem</h4>
              <ul className="space-y-2 text-white/50 text-sm font-medium">
                <li>
                  <button
                    onClick={() => setIsPartnerModalOpen(true)}
                    className="hover:text-brand-primary transition-colors cursor-pointer"
                  >
                    Apply as Partner
                  </button>
                </li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Creator Portal</a></li>
                <li>
                  <button
                    onClick={() => setIsNewsletterModalOpen(true)}
                    className="hover:text-brand-primary transition-colors cursor-pointer"
                  >
                    Investor Newsletter
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-white/50 text-sm font-medium">
                <li>
                  <button
                    onClick={() => setIsGuaranteeModalOpen(true)}
                    className="hover:text-brand-primary transition-colors cursor-pointer text-left"
                  >
                    101% Guarantee Terms
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setIsEscrowModalOpen(true)}
                    className="hover:text-brand-primary transition-colors cursor-pointer text-left"
                  >
                    Escrow Details
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setIsPrivacyModalOpen(true)}
                    className="hover:text-brand-primary transition-colors cursor-pointer text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/40 text-sm mb-4 md:mb-0">
              © 2026 Crowdfunding Hub for All. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
