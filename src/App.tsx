import React, { useState } from 'react';
import { 
  Play, 
  SkipForward, 
  Volume2, 
  Settings, 
  Maximize, 
  Plus, 
  Share2, 
  Search, 
  Bell, 
  History,
  Trophy,
  Tv,
  Film,
  Zap,
  Mic,
  Monitor,
  Gamepad2,
  Lock,
  ChevronRight,
  TrendingUp,
  Bookmark,
  Download,
  LayoutDashboard,
  Send,
  RefreshCw,
  Pentagon,
  Star,
  Heart,
  Home
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { SupabaseManager } from './components/SupabaseManager';

// --- TYPES ---
type View = 'MOVIES' | 'VIP' | 'ADMIN' | 'CLOUD_DATA';

// --- COMPONENTS ---

const Header = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => (
  <header className="bg-black/60 backdrop-blur-lg border-b border-white/10 flex justify-between items-center w-full px-6 py-3 fixed top-0 z-50">
    <div className="flex items-center gap-8">
      <span className="text-2xl font-black italic text-primary tracking-tight cursor-pointer" onClick={() => setView('MOVIES')}>CINEPRO</span>
      <nav className="hidden md:flex gap-6">
        <button 
          onClick={() => setView('MOVIES')}
          className={`text-body-sm font-semibold transition-colors ${currentView === 'MOVIES' ? 'text-primary border-b-2 border-primary pb-1' : 'text-gray-400 hover:text-white'}`}
        >
          Movies
        </button>
        <button className="text-gray-400 hover:text-white transition-colors text-body-sm">TV Shows</button>
        <button 
          onClick={() => setView('VIP')}
          className={`text-body-sm font-semibold transition-colors ${currentView === 'VIP' ? 'text-primary border-b-2 border-primary pb-1' : 'text-gray-400 hover:text-white'}`}
        >
          VIP
        </button>
        <button 
          onClick={() => setView('CLOUD_DATA')}
          className={`text-body-sm font-semibold transition-colors ${currentView === 'CLOUD_DATA' ? 'text-primary border-b-2 border-primary pb-1' : 'text-gray-400 hover:text-white'}`}
        >
          Cloud Data
        </button>
        <button 
          onClick={() => setView('ADMIN')}
          className={`text-body-sm font-semibold transition-colors ${currentView === 'ADMIN' ? 'text-primary border-b-2 border-primary pb-1' : 'text-gray-400 hover:text-white'}`}
        >
          Ad Manager
        </button>
      </nav>
    </div>
    <div className="flex items-center gap-4">
      <div className="relative flex items-center bg-white/5 rounded-full px-4 py-1.5 border border-white/10">
        <Search className="text-on-surface-variant w-4 h-4" />
        <input className="bg-transparent border-none focus:ring-0 text-sm w-48 text-white ml-2" placeholder="Search titles..." type="text"/>
      </div>
      <Bell className="text-gray-400 cursor-pointer w-5 h-5 hover:text-white transition-colors" />
      <History className="text-gray-400 cursor-pointer w-5 h-5 hover:text-white transition-colors" />
      <div className="h-8 w-8 rounded-full overflow-hidden border border-primary/30">
        <img alt="User" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgY_NxQAt0IMEvrWKNgjgNGEVSCNQjSFSZMeXFOxSAddVCz7jnh0y2-dwnNF57K7w9l9Ek-DRK3hmIwhPvrnsNyAvCQkI6YLgbmmohtyGiG6N21nhm_lmgn0eoHdW73XQGz9sfrmbg2AxaoFj5z_QSi_OVBvhdI5x3RKAyfdFolncbW2YFJA9P2y88FPc5xyOSAS4NNHUHVNpnhLJglpBtwr0ySnpOYU4ByFElhrm4KLf7vqDmdN8covykhh0PJ_Ah84nLPzvwGEY" />
      </div>
    </div>
  </header>
);

const BottomNav = ({ setView, currentView }: { setView: (v: View) => void, currentView: View }) => (
  <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 pb-safe bg-black/80 backdrop-blur-2xl border-t border-white/10">
    <div 
      onClick={() => setView('MOVIES')}
      className={`flex flex-col items-center justify-center cursor-pointer transition-all ${currentView === 'MOVIES' ? 'text-primary scale-110' : 'text-gray-500'}`}
    >
      <Home className="w-6 h-6" />
      <span className="text-[10px] uppercase font-bold mt-1">Home</span>
    </div>
    <div className="flex flex-col items-center justify-center text-gray-500">
      <Play className="w-6 h-6" />
      <span className="text-[10px] uppercase font-bold mt-1">Shorts</span>
    </div>
    <div 
      onClick={() => setView('VIP')}
      className={`flex flex-col items-center justify-center cursor-pointer transition-all ${currentView === 'VIP' ? 'text-primary scale-110' : 'text-gray-500'}`}
    >
      <Trophy className="w-6 h-6" />
      <span className="text-[10px] uppercase font-bold mt-1">VIP</span>
    </div>
    <div 
      onClick={() => setView('CLOUD_DATA')}
      className={`flex flex-col items-center justify-center cursor-pointer transition-all ${currentView === 'CLOUD_DATA' ? 'text-primary scale-110' : 'text-gray-500'}`}
    >
      <Zap className="w-6 h-6" />
      <span className="text-[10px] uppercase font-bold mt-1">Cloud</span>
    </div>
    <div 
      onClick={() => setView('ADMIN')}
      className={`flex flex-col items-center justify-center cursor-pointer transition-all ${currentView === 'ADMIN' ? 'text-primary scale-110' : 'text-gray-500'}`}
    >
      <LayoutDashboard className="w-6 h-6" />
      <span className="text-[10px] uppercase font-bold mt-1">Admin</span>
    </div>
  </nav>
);

// --- SCREEN 1: PLAYER VIEW ---

const PlayerView = () => {
  const [showInteractive, setShowInteractive] = useState(true);

  return (
    <div className="grid grid-cols-12 gap-6 pt-6">
      <section className="col-span-12 lg:col-span-9 space-y-6">
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-white/5 group">
          <img 
            alt="Movie Scene" 
            className="w-full h-full object-cover opacity-60" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIJMbtMZ-PUyZ5iAeRNlM_w2EYa7TZJxjFlCluhK-vafli0mNnv8zGDPpsnFMxgLBMRBHlqTLMoqyK-oGN40xkF9O4F22fZKAwWUJJff3jjpvKJtvEvHykvA4XDhiAjhK2GImmfayToHciJYru01Pu369nm2Frv1RkgtfpZ9PwEHxGnqONRBX5-4GW-OTK5ZctwyFm7cmWNlFaV-pM0uofIWK0a3fmIIsfLmZZ7ZhYCvZrSbCdhvxXsqSfJVTR3XM9NIY_X8Pm26k" 
          />
          
          {/* Top Notification */}
          <div className="absolute top-6 right-6 z-30">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel px-4 py-3 rounded-xl flex items-center gap-3 border-primary/20"
            >
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#40e965]"></div>
              <p className="text-xs font-medium text-white/90">High engagement detected. Mid-roll ad cancelled.</p>
            </motion.div>
          </div>

          {/* Ad Skip UI */}
          <div className="absolute top-24 right-6 z-20 flex flex-col items-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center">
              <button className="bg-primary text-black px-6 py-2 rounded-l-lg font-bold text-[10px] uppercase flex items-center gap-2 hover:brightness-110 transition-all">
                Skip Ad
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="bg-black/80 px-4 py-2 border-l border-white/20 rounded-r-lg font-mono text-primary font-bold text-sm">
                0:00
              </div>
            </div>
            <div className="glass-panel p-3 rounded-lg border-primary/20 text-right space-y-1">
              <div className="flex items-center justify-end gap-2 text-[10px] font-bold uppercase tracking-wider">
                <span className="text-white/40">Match Score:</span>
                <span className="text-primary">92</span>
              </div>
              <p className="text-[10px] text-white/40 italic">High Digital Product Affinity</p>
              <button className="text-secondary font-bold text-[10px] uppercase pt-1 hover:underline">
                Watch 30s for 1-Day VIP
              </button>
            </div>
          </div>

          {/* Interactive Break Overlay */}
          <AnimatePresence>
            {showInteractive && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6"
              >
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="glass-panel w-96 p-8 rounded-2xl border-primary/30 flex flex-col items-center text-center shadow-2xl"
                >
                  <Gamepad2 className="text-primary w-12 h-12 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Interactive Break</h3>
                  <p className="text-sm text-white/60 mb-6 px-4">Complete 3 levels to skip all ads this episode! Time counts towards ad duration.</p>
                  
                  <div className="grid grid-cols-4 gap-3 mb-8">
                    {[Pentagon, Star, Heart, Pentagon].map((Icon, i) => (
                      <div key={i} className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group hover:bg-primary/20 transition-colors cursor-pointer">
                        <Icon className="w-6 h-6" />
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => setShowInteractive(false)}
                    className="w-full bg-primary text-black py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_20px_rgba(64,233,101,0.4)] transition-all active:scale-95"
                  >
                    START MINI-GAME
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls Bar */}
          <div className="absolute bottom-0 left-0 w-full glass-panel border-x-0 border-b-0 p-6 pt-10 group-hover:translate-y-0 translate-y-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
             {/* Progress Bar & Emotion Curve */}
             <div className="relative h-12 w-full flex items-end mb-4">
                <svg className="absolute bottom-0 w-full h-8 overflow-visible opacity-20" preserveAspectRatio="none">
                  <path d="M0 20 Q 50 5, 100 20 T 200 20 T 300 10 T 400 25 T 500 15 T 600 20 T 700 5 T 800 20 T 900 15 T 1000 20" fill="none" stroke="white" strokeWidth="1.5"></path>
                  <path d="M0 20 Q 50 5, 100 20 T 200 20 T 300 10" fill="none" stroke="#40e965" strokeWidth="2" className="opacity-80"></path>
                </svg>
                <div className="absolute left-[25%] -top-2 px-2 py-0.5 bg-primary/20 rounded border border-primary/40">
                  <span className="text-[9px] font-bold text-primary uppercase">High Tension</span>
                </div>
                <div className="absolute left-[60%] -top-2 px-2 py-0.5 bg-white/5 rounded border border-white/20">
                  <span className="text-[9px] font-bold text-white/40 uppercase">Calm Zone</span>
                </div>
                <div className="w-full h-1 bg-white/20 rounded-full relative z-10 cursor-pointer">
                  <div className="absolute h-full w-[30%] bg-primary rounded-full relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_#40e965]"></div>
                  </div>
                </div>
             </div>

             <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <Play className="w-8 h-8 fill-white cursor-pointer hover:text-primary transition-colors" />
                  <SkipForward className="w-6 h-6 fill-white cursor-pointer hover:text-primary transition-colors" />
                  <div className="flex items-center gap-2 group/vol">
                    <Volume2 className="w-6 h-6" />
                    <div className="w-20 h-1 bg-white/20 rounded-full">
                      <div className="w-[70%] h-full bg-white rounded-full"></div>
                    </div>
                  </div>
                  <span className="text-xs text-white/40">14:22 / 1:45:00</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-primary text-[10px] font-bold uppercase">
                    <Tv className="w-4 h-4" /> EN/CH
                  </div>
                  <button className="bg-white/10 px-3 py-1 rounded text-[10px] font-bold uppercase border border-white/10 hover:border-primary/50 transition-colors">4K DOLBY</button>
                  <Settings className="w-5 h-5 cursor-pointer hover:text-primary" />
                  <Maximize className="w-5 h-5 cursor-pointer hover:text-primary" />
                </div>
             </div>
          </div>
        </div>

        {/* Metadata */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Eclipse of the Void: Resurgence</h1>
              <div className="flex items-center gap-4 text-sm text-white/40 font-medium">
                <span className="text-primary font-bold">9.8 Score</span>
                <span>2024</span>
                <span>Sci-Fi / Action</span>
                <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold">PG-13</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="bg-surface-variant p-3 rounded-full hover:bg-white/10 transition-colors"><Plus className="w-5 h-5" /></button>
              <button className="bg-surface-variant p-3 rounded-full hover:bg-white/10 transition-colors"><Share2 className="w-5 h-5" /></button>
            </div>
          </div>
          <p className="text-sm text-white/60 max-w-3xl leading-relaxed">
            In the year 2142, the last survivors of the orbital colonies must decide the fate of humanity as a cosmic anomaly threatens to consume the solar system. Visual effects crafted by AI-powered rendering engines.
          </p>
        </div>
      </section>

      {/* Sidebar */}
      <aside className="col-span-12 lg:col-span-3 space-y-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Up Next</h2>
          <span className="text-primary text-[10px] font-bold uppercase cursor-pointer hover:underline">Auto-play ON</span>
        </div>

        {[
          { title: "Project Chimera: The Awakening", duration: "45:00", views: "4.2M", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3XepyNX1pl--ig0tLjVP798Z295AzO_jyENzqKOjjRJVcE38HdU_xEYfiF2tGfpqy8KecHKJDorTt_SWv_6SA14Ft0vg_NAZWdTajf0yXRf8UjFaIttitIM4jBziK8pbStopcjZQlvm6hhAfBzj53mIRzM1kBHrdP86HumBigqgDj0O_xIBgDT1YVbpN6SuYFQmj80XaK1yOPHZuX61BxlKGTshzzYeyKC9M5-TeL76ujKYI5wUpSIGBnO43bESis7ZtGXqGEZD0", progress: 85 },
          { title: "The Silent Protocol", vip: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC47Oh6yb09GDIAXHBbgHCLqSX9ovQAIeN9pMgk-skq0a2nKFLWyMr7k4ROss-ofkN4rKuE4-nNCQzyoo8G3epCHTJwRtXITFLdT36nInYuzHa_6nE6g2GiVbmnDL2-P08KjgG37Cvt43coCGvdtHCMvo8LNIsMrqD9-Prdu_rn9h4x3OrkcjFu7J9hHi7UPCIbCDR-0-LwQSjYB2vtuf27l0BgZvL0PjYg9ZvisURy4ZAGwfgp-MTVF0PzjZXTag-n0yL1JKsbzng" },
          { title: "Interstellar Horizons: Origin", duration: "1:12:30", views: "8.9 Score", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_FaQzyNMtkiMpkhHxuBqPCzkx34aBzFBXO2btFi-VjxJaI_AGRg_sJ-XZG0hOYoazdNDKydx4oNWrJ6IzctHcHBAJxdgVABI7ZnvYMTFmr7pPC5JUd6bxn4eH9epwQMPEP7qDGbfx0l-mnDFcNcsHqtYNbZCE5flkSlKtERepBkJ_Vd-7ZBabnJVmDwV-drXDrQKQrF5IP6k8xOMjFhGZuobHc-BiIZyYVC8Regxb4UPNWMyXIm_KsEZRQ17H2cTZvVimQTymyFQ" }
        ].map((item, idx) => (
          <div key={idx} className="flex gap-4 group cursor-pointer">
            <div className="relative w-32 shrink-0 aspect-video rounded-lg overflow-hidden border border-white/10 group-hover:border-primary/50 transition-all">
              <img src={item.img} className={`w-full h-full object-cover transition-transform group-hover:scale-105 ${item.vip ? 'opacity-40' : ''}`} alt="" />
              {item.duration && <div className="absolute bottom-1 right-1 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-bold text-white tracking-widest">{item.duration}</div>}
              {item.progress && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                   <div style={{ width: `${item.progress}%` }} className="h-full bg-primary" />
                </div>
              )}
              {item.vip && (
                <div className="absolute inset-0 flex flex-col items-center justify-center font-bold">
                  <Lock className="w-6 h-6 text-secondary mb-1" />
                  <div className="bg-secondary text-black px-2 py-0.5 rounded text-[9px] uppercase tracking-tighter">VIP ONLY</div>
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center gap-1">
              <h3 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">{item.title}</h3>
              <p className={`text-[10px] font-bold uppercase tracking-wider ${item.vip ? 'text-secondary' : 'text-white/40'}`}>
                {item.vip ? 'Available for VIP Only' : `EP 12 • ${item.views}`}
              </p>
            </div>
          </div>
        ))}

        {/* Native Ad */}
        <div className="bg-surface-container rounded-xl p-5 border border-primary/20 hover:border-primary/50 transition-all cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 px-2 py-0.5 bg-primary/20 text-primary text-[8px] font-black uppercase rounded-bl-lg tracking-widest">NATIVE AI MATCH</div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/10 rounded-lg p-2 transition-transform group-hover:scale-110">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0hlfFOalMhciZo_2en4puMoJV70-DZiZgufHEz5XIaqj0uwXV-ItTri9crBAcAkr5oyZwKQk5amvDH0BnEDrgxB0ElC5l_KhDCoMU8orDOEIN-PPe_kAelMwOVoVgd2kguCUF32vZtrWLB446yOlacUu_45tY9Msl0tvVmoCMKxIoCRGeUa1y2g8neZ1oyxcIzcYlqO87BaGT3tXoYyOcWfQZRjU0XMdSwToKIR_3MffbQD8cMHCRVMAV8vhDDiC8XUXYYY2vH7A" className="w-full h-full object-contain" alt="" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-primary">Pulse Runner X-9</h4>
              <p className="text-[10px] text-white/40 font-medium">Optimized for high-speed performance</p>
            </div>
          </div>
          <button className="w-full mt-4 bg-white/5 hover:bg-primary/20 text-white text-[10px] font-black py-2.5 rounded-lg border border-white/10 transition-all uppercase tracking-widest">
            SHOP THE LOOK
          </button>
        </div>
      </aside>
    </div>
  );
}

// --- SCREEN 2: VIP REWARDS ---

const RewardsView = () => {
  return (
    <div className="space-y-12 pt-6">
      <section className="relative group">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-10 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl border-primary/20"
        >
          {/* Abstract background decorative elements */}
          <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-primary rounded-full blur-[120px]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          </div>

          <div className="relative z-10 space-y-4 text-center md:text-left">
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] opacity-80">CURRENT BALANCE</p>
            <div className="flex items-baseline justify-center md:justify-start gap-4">
              <h2 className="text-6xl font-black text-white tracking-tighter">1,250</h2>
              <span className="text-primary font-bold text-xl uppercase tracking-widest">Points</span>
            </div>
            <p className="text-sm text-white/50 max-w-md leading-relaxed">
              Earn more points by watching premium content, participating in live events, and inviting friends.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-4 justify-center">
            <button className="bg-primary text-black px-10 py-4 rounded-xl font-black text-xs uppercase tracking-[0.1em] hover:scale-105 transition-all shadow-xl shadow-primary/20 active:scale-95">
              EARN MORE POINTS
            </button>
            <button className="border border-white/10 bg-white/5 backdrop-blur-md px-10 py-4 rounded-xl font-black text-xs uppercase tracking-[0.1em] hover:bg-white/10 transition-all active:scale-95">
              HISTORY
            </button>
          </div>
        </motion.div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold tracking-tight">Exclusive Rewards</h3>
            <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-none">
              {['ALL REWARDS', 'VIP ONLY', 'VOUCHERS'].map((tab, i) => (
                <span key={tab} className={`text-[10px] font-black uppercase tracking-widest pb-1 border-b-2 transition-all cursor-pointer whitespace-nowrap ${i === 0 ? 'text-primary border-primary' : 'text-white/30 border-transparent hover:text-white'}`}>
                  {tab}
                </span>
              ))}
            </div>
          </div>
          <div className="text-[11px] font-bold text-white/30 uppercase tracking-widest">
            Sort by: <span className="text-white">Points Low to High</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[
            { tag: 'POPULAR', title: '1-Day Ad-Free Pass', desc: 'Enjoy uninterrupted 4K cinema experience for 24 hours.', pts: 200, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtFzQ-KboyyoyxcgTsgYTJrvv2dAFRjaME7RGUlT_od34c6aRNEqwxCygf_SboqTso-QSK1SuHklpHMybue0RsVtfcbI9yItCGKnrhrrPjC_Zrk7MTmlb-9vt11TCwoWFQZDlZdptrC_hfSG0jLSRwerOuHihamMdSp779AnovotzHQTKKT5wWJqFpm_kD6KXbZM_6e8i8LGUc52oE7fMFQ90Gz0UhkRcR7Hvv5ifZoXqLHQaDBaJZhhgAcwm6WEwwIMnYz7ZjMZg' },
            { title: 'Mobile Phone Voucher', desc: '$50 Discount on latest smartphones in our partner store.', pts: 5000, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBohJiX-ttnCMeZyCflhtey53QIoJ6GocQH8Q8zSe2tzu1fd0bkFwBRRSCz3mNeQBBRI_uZ_xHCTH3JsvJ8E25eyLyC-W7Rl6tiK7-PQXiD594STf7k9pRNbiR6a4rT-Xn0oO_kFtUqQehSWCnqWxIjDFRlB2LIgwElMtQGWakk-ygCzrZM45671nRB4IYJKdQgX6rzllRJ-AA_gbXDnmAOXlsIooASXqSiPQDht9B8U0KR5oOtR3Oj_bSxiFJT5Kbgi1IuAy39t8s' },
            { title: 'Milk Gift Box', desc: 'Premium selection of organic dairy products delivered to you.', pts: 800, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApPDUyXbYButsIoY6spZFM_lV1QjyoWNNSrZfHsQz9uTfjcg7C0i3dGh7pNT6Sw-sRjyYRAZ8xGgTL3TiXf9KH8x1lqUp_2gcaptm9qjuM1yxvj0TXCUfj-ZN7yotMrvqT6hqN466w-yFZoIhaU4BxR7Pp8owJaMJFEL3IktRpxoCk6PkbP2w25LvIi_TF0LWMheUSg6dZXR69HQPalQrYMvToG64Dkva82RFEYOzSMY3Q0MRdnhYM5SbWSck_nB6oTRPiaDmRhMg' },
            { tag: 'ELITE', title: 'Monthly VIP Upgrade', desc: 'Full access to CinePro Originals and 8K HDR streaming.', pts: 1500, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAt065LY2GjExlju-VDqcAUAaxLByi4y_SaZt0UySE-yDDLDXEiZbMkWjpn7rZJJ5jVJAiEW2LDuiLfvlmCQElfwN_TUXDv551OdSyjjHrD8HArlyZJZciBZ0HzGPWVcjxWHn64-xGoSIeiak7TDLKH0v9MtVe_zk8Y2oF3ua1kvYZpakDQM8pVUoGS9NjlL22FAD7SceLde9TF3HGdBhGLEDHPZUj_T6GiD7wrLjsaCk8xlA_M2oLCoLwy7iVMDbBfoncVQExEopw' },
            { title: 'Season Pass Voucher', desc: 'Unlock any entire season of your favorite premium TV show.', pts: 600, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3Ojn0fEog7zj6Zm0W378FNaPc97X4BFvMVoArHTEgN8M8-r_R9PgOidX5npsZ87xGlxSveuKSgM15FwULUkSxoGzZtk9AoZ4FzlsoqoOHfclYvrDqpAjL4JLMRTWNr6Ih5eKh0I4PfC03gZCf4dEuX5WrQm8SkJOnSHa5-srl2DlnDezMjTyIUS1LwZASv_pKqQO3SNhP4h9nGyzPuSyLpAkIgLkZNPi_wybV_EjUyEMWAuhPih5W38hGqqQEX4SyHh0XT0CSsTI' },
            { title: 'Exclusive Hoodie', desc: 'Limited edition CinePro embroidered black comfort-fit hoodie.', pts: 3200, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZ5-ampbWrjSORD0QLo96eLFwDkcNj5O-elFqtAn1BElvU5QwLRec-hdc8Y6xuoRc1wX3E3MQ8FZSPywxwd76rsfdcuP0S1hdlokB_ozTmhRm2FZRi6JrPWNAOnnDOLXsuaOXiIiIe_BsFRRURFTxQKZLynVUhIIVctYWx1MS1sl6eriCknnETQ9JGqx6Yh9ede0nu3qQfr62ssU2e6vitGejg08xGuXOX51hV74S0qxMNJyQvaLT9cRYzEzWHavcmZNLAR0Mvyis' },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-panel group overflow-hidden rounded-2xl flex flex-col hover:border-primary/40 transition-all hover:-translate-y-1"
            >
              <div className="h-48 relative overflow-hidden bg-surface-variant flex items-center justify-center">
                <img src={item.img} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" alt="" />
                {item.tag && (
                  <span className={`absolute top-4 left-4 text-[9px] font-black px-2 py-1 rounded shadow-lg tracking-widest ${item.tag === 'ELITE' ? 'bg-secondary text-black' : 'bg-primary text-black'}`}>
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                <p className="text-xs text-white/40 leading-relaxed mb-6">{item.desc}</p>
                <div className="mt-auto flex justify-between items-center">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-primary">{item.pts}</span>
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">pts</span>
                  </div>
                  <button className="bg-primary/10 text-primary border border-primary/20 px-5 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-black transition-all">REDEEM</button>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Locked State Container */}
          <div className="glass-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center opacity-40 border-dashed border-white/10 group overflow-hidden">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 ring-1 ring-white/10 group-hover:scale-110 transition-transform">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">MORE REWARDS</h4>
            <p className="text-xs text-white/40 leading-relaxed">Level up your VIP status to unlock more high-tier physical rewards.</p>
            <div className="mt-8 w-full space-y-3">
               <div className="h-2 w-full bg-white/5 rounded-full" />
               <div className="h-6 w-full bg-white/5 rounded-lg" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- SCREEN 3: AD MANAGER ---

const AdDashboardView = () => {
  return (
    <div className="grid grid-cols-12 gap-8 pt-6 pb-12">
      <div className="col-span-12 flex items-center justify-between mb-2">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">AI Ad Management Dashboard</h2>
          <p className="text-sm text-white/40 font-medium">Real-time audience matching & IP product generation</p>
        </div>
        <div className="glass-panel px-5 py-2.5 rounded-xl border-primary/20 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#40e965]"></div>
          <span className="text-[10px] font-black text-white uppercase tracking-widest">AI Engine: Online</span>
        </div>
      </div>

      {/* Persona Analysis & Inventory */}
      <section className="col-span-12 lg:col-span-5 space-y-6">
        <div className="glass-panel p-8 rounded-2xl border-white/5 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-primary flex items-center gap-2 tracking-tight">
              <Search className="w-5 h-5" /> Target Persona
            </h3>
            <div className="flex gap-2">
              <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest border border-blue-500/30">WECHAT</span>
              <span className="bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest border border-indigo-500/30">QQ</span>
            </div>
          </div>

          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full border-2 border-primary/40 overflow-hidden ring-4 ring-primary/10">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEaM27Q16CHUh-KFMWqMHQi9QZu2EcTfzPGQiaPcsDZp6pKZhTT43uCJE93O5BWU4ZjT25lS-9dD5j8Oko6mML6cEOF_-p0RrNCCNY9lrnpzr21w_sb6SHvWoBQPhh3hxWJVgaI9Cftrtk0lGdEAAOVv0Ip3joz1cuLPrPayknzlZHplvoJZDi7kMMPmhN0OHanrrPQhGgFDd2tsBODL_R1n44TM-7JRSKwpCo475mRvtlprH2inAmrYg7CaGqWlSz41Swm6olITM" alt="" />
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight">User ID: 8829-XJ-90</p>
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Last Active: 2 mins ago</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Recent Interests</p>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Monitor, label: 'Smartphones' },
                { icon: Zap, label: 'Low-sugar snacks' },
                { icon: Heart, label: 'Beauty products' }
              ].map((pill, i) => (
                <div key={i} className="bg-white/5 border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors cursor-default">
                  <pill.icon className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[11px] font-bold text-white/80">{pill.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/5">
            <div className="flex justify-between items-end mb-3">
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Profile Accuracy</p>
              <p className="text-2xl font-black text-primary">94.2%</p>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "94.2%" }}
                className="bg-primary h-full shadow-[0_0_10px_#40e965]" 
               />
            </div>
          </div>
        </div>
      </section>

      <section className="col-span-12 lg:col-span-7">
        <div className="glass-panel h-full rounded-2xl border-white/5 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h3 className="text-xl font-bold tracking-tight">Recommended Inventory</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[460px]">
             {[
               { title: 'Latest Phone Ad', campaign: 'Nebula Pro Launch', ctr: '4.8%', type: 'AI In-Scene', tag: 'HIGH PRIORITY', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqWPfz1_jDCG_-yGhgnS3Zjcr-Wa4NdxdmXvkEsb-fSShKC0kgSwXD59fv7W9YTmvSQn_o9aBRU4kQgsVeCFREv7TElmPSh4HbX7RiTuTxz2P8v4XzIV4_qU8SOfhJ3EBHgAKB3cWpPmHHG6dqqJxctFAkZ6xfXrIDBx6VtCDRIwPpQkRVaHyohfNT4Sj17OLAj2dcxBI0j6BK_8Oq4EJg8KynYByKb56WNwX2VAY0Okf4Q4FQxp48JV0YP_cpnwKvaz_viakG9wI', score: 98 },
               { title: 'Organic Milk Ad', campaign: 'Green Life Wellness', ctr: '3.2%', type: 'Dynamic Overlay', tag: 'REMARKETING', type2: 'secondary', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfHbTAZ_S0_KJXq0fmkrQkPkz12PVRzm5dhQ-zMw_VNJNPQ6bsDaGmQ8uLVCba8V66z1yk9wgP-uZH7Ikkm91ECzS_AAVi5BoRoeqVQRVJgskevbnZqqg958gBbW-UIxuxWaYsW4Hes1cXQ7eRNQ87mvoahaX2oXAxHkQNllti8zQj8n2FvOyFWIpKP0n6xvCt2y3XN7m_XYoDdBS32HWdVujZ17hHQsQhXEWRJMIs_qjQlH4Rx2aCx5gwthiUg6jPpW-7LKYUjHI', score: 85 },
               { title: 'Luxury Essence Serum', campaign: 'Velvet Skin 2024', ctr: '2.1%', type: 'Object Replacement', tag: 'NEW CAPTURE', type2: 'neutral', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1rBUlogEO3dkFeF6Ir5Mot02HBiHRVg_KnMBBi02J4BuoTtZVo5GKKx54BijcS9UBbc7HqsTCkwbD7E8vPEbR3vvTvgEoyOUpKTqXO_Ja99-uID204whmdBH7hYzCXWiHeEb9qqXD8g2tdW-yyb91YA2_CIJrEZri4D5qq8OXuiyaB5P3livL0R4XHOQA6c1wWVDGBHbmWsCfWVqsARgMJTyWnBY-BlDIHmWmH9Gq4py-xUsfLGzc6i8LRrDGGdFGjUqZpgC2SwI', score: 72 }
             ].map((ad, i) => (
               <div key={i} className="relative group bg-white/5 border border-white/10 rounded-xl p-4 transition-all hover:bg-white/10 cursor-pointer overflow-hidden">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-white/5">
                      <img className="w-full h-full object-cover" src={ad.img} alt="" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="text-base font-bold truncate pr-4">{ad.title}</h4>
                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${ad.type2 === 'secondary' ? 'text-secondary border-secondary/30' : ad.type2 === 'neutral' ? 'text-white/40 border-white/10' : 'text-primary border-primary/30'}`}>
                          {ad.tag}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-white/30 uppercase tracking-wider mt-1">{ad.campaign}</p>
                      <div className="flex gap-6 mt-4">
                        <div className="space-y-0.5">
                          <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.1em]">CTR</p>
                          <p className="text-xs font-bold text-primary">{ad.ctr}</p>
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.1em]">Placement</p>
                          <p className="text-xs font-bold">{ad.type}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover Match Score */}
                  <div className="absolute inset-0 bg-primary/95 flex flex-col items-center justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-[10px] font-black text-black uppercase tracking-[0.3em]">MATCHING SCORE</p>
                    <p className="text-5xl font-black text-black tracking-tighter">{ad.score}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* AI IP Generation Preview */}
      <section className="col-span-12 glass-panel rounded-3xl overflow-hidden shadow-2xl border-white/10">
        <div className="p-8 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 bg-black/40">
           <div className="space-y-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-primary flex items-center gap-2 justify-center md:justify-start tracking-tight">
                <Zap className="w-5 h-5 fill-primary" /> AI In-Scene IP Generation
              </h3>
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
                Current Scene: <i className="text-white">Palace of Whispers</i> (Ep. 14, 22:15)
              </p>
           </div>
           <div className="flex gap-4">
              <button className="bg-white/5 hover:bg-white/10 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 border border-white/10 transition-all active:scale-95">
                <RefreshCw className="w-4 h-4" /> Regenerate
              </button>
              <button className="bg-secondary text-black px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(253,144,0,0.3)] hover:brightness-110 transition-all active:scale-95">
                Apply Placement
              </button>
           </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiA8-IXFlPu1rmEncx2XAyUanTm3h8Vcs85XNJPwe8I3gh6Nc3hdzHR4KXpfBgM--YeZ-lg-ie769l-ZyAjsoSZlAqUa8fVD1_l2ketegS8vwZH0Jxhg7ezIurBOuWI0kf6LE_h-0tzKTO3OsNh4Y-nJbMkl5k18rJF_n9_uTziqQuLzbiKw6a6n8LXgIp9AKZDPMApaqRnxj1HUyPRXEM0eCC1CHKoYkMO4jq3hLh-iXFF0KzNgfkgHZ2BsBtsEFQyPMLNF2jaVg" className="w-full h-full object-cover opacity-80" alt="" />
          
          {/* AI Detection Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[28%] h-[45%] border-2 border-primary/30 rounded-[3rem] flex items-center justify-center group">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-primary text-black px-4 py-1 rounded-full text-[10px] font-black tracking-widest">
                ACTOR_HAND_DETECTED
              </div>
              <motion.div 
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-14 h-24 bg-primary/20 border-2 border-primary border-dashed rounded-xl" 
              />
            </div>
          </div>

          {/* Placement Analytics Widget */}
          <div className="absolute bottom-28 right-8 glass-panel p-5 rounded-2xl border-primary/20 shadow-2xl scale-90 md:scale-100">
            <p className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mb-4">Placement Analytics</p>
            <div className="space-y-2.5">
               {[
                 { label: 'Occlusion', val: '0.0%', color: 'text-white' },
                 { label: 'Lighting Match', val: '99.8%', color: 'text-primary' },
                 { label: 'Subliminal Score', val: 'High', color: 'text-white' }
               ].map((metric, i) => (
                 <div key={i} className="flex justify-between gap-12 border-b border-white/5 pb-1 last:border-0 last:pb-0">
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{metric.label}</span>
                    <span className={`text-[10px] font-bold ${metric.color}`}>{metric.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Refinement Prompt */}
          <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
             <div className="glass-panel p-2 rounded-2xl flex items-center gap-4 max-w-5xl mx-auto shadow-2xl border-white/20">
                <div className="flex-1 px-6">
                  <input className="w-full bg-transparent border-none text-white focus:ring-0 text-sm placeholder:text-white/30 font-medium" placeholder="Refine placement (e.g., 'Make the phone gold to match the robes')..." type="text" />
                </div>
                <button className="bg-primary text-black px-8 py-4 rounded-xl flex items-center gap-2 hover:brightness-110 transition-all font-black text-[10px] uppercase tracking-widest active:scale-95 shadow-lg shadow-primary/20">
                  <Send className="w-4 h-4" /> Update AI
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* FAB */}
      <div className="fixed bottom-10 right-10 z-[60]">
        <button className="w-16 h-16 rounded-full bg-primary text-black flex items-center justify-center shadow-[0_0_30px_#40e965] hover:scale-110 hover:shadow-[0_0_50px_#40e965] transition-all duration-300 active:scale-95 group">
          <Plus className="w-8 h-8 font-black" />
          <span className="absolute right-full mr-6 bg-surface-container-highest text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none shadow-2xl">
            New Campaign
          </span>
        </button>
      </div>
    </div>
  );
}

// --- MAIN APP ---

export default function App() {
  const [view, setView] = useState<View>('MOVIES');

  return (
    <div className="min-h-screen bg-black">
      <Header currentView={view} setView={setView} />
      
      <main className="pt-20 pb-28 px-6 max-w-[1440px] mx-auto">
        <AnimatePresence mode="wait">
          {view === 'MOVIES' && (
            <motion.div
              key="movies"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <PlayerView />
            </motion.div>
          )}

          {view === 'VIP' && (
            <motion.div
              key="vip"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <RewardsView />
            </motion.div>
          )}

          {view === 'ADMIN' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <AdDashboardView />
            </motion.div>
          )}

          {view === 'CLOUD_DATA' && (
            <motion.div
              key="cloud"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <SupabaseManager />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNav setView={setView} currentView={view} />
    </div>
  );
}
