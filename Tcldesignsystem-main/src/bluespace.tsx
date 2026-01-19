import React, { useState } from 'react';
import { 
  Terminal, 
  Compass, 
  Ghost, 
  Layers, 
  Cpu, 
  ArrowRight, 
  Search,
  X,
  FileText, 
  Play, 
  Mic, 
  Box, 
  Zap, 
  Grid,
  Menu
} from 'lucide-react';
import { Button } from './components/ui/Button';
import { GlassPanel } from './components/ui/GlassPanel';
import { SectionHeader } from './components/ui/SectionHeader';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { useTheme } from './hooks/useTheme';

/* ---------------------------------------------------------------------
   BLUESPACE-SPECIFIC EFFECTS (Keep unique to this product)
   --------------------------------------------------------------------- */

const GridBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-20">
    <div className="absolute inset-0" 
         style={{ 
           backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)', 
           backgroundSize: '40px 40px' 
         }} 
    />
  </div>
);

const Scanline = () => (
  <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay bg-repeat-y"
       style={{ backgroundSize: '100% 4px', backgroundImage: 'linear-gradient(0deg, transparent 25%, #fff 25%, #fff 50%, transparent 50%, transparent 75%, #fff 75%, #fff 100%)' }}
  />
);

const Noise = () => (
  <div className="fixed inset-0 z-40 pointer-events-none opacity-[0.03] mix-blend-overlay"
       style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
  />
);

/* ---------------------------------------------------------------------
   BLUESPACE ACCENT COLOR (Product-specific)
   --------------------------------------------------------------------- */
const BLUESPACE_ACCENT = '#2563eb'; // Blue-600

/* ---------------------------------------------------------------------
   COMPONENTS
   --------------------------------------------------------------------- */

const Navbar = ({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-surface-glass)] backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group cursor-pointer">
          <div 
            className="w-8 h-8 flex items-center justify-center border group-hover:rotate-45 transition-transform duration-300"
            style={{ 
              backgroundColor: BLUESPACE_ACCENT,
              borderColor: BLUESPACE_ACCENT
            }}
          >
            <Terminal size={16} className="text-white" />
          </div>
          <span className="font-sans font-black tracking-tighter text-xl text-[var(--color-text-primary)]">
            BlueSpace<span style={{ color: BLUESPACE_ACCENT }}>OS</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-[var(--color-text-secondary)]">
          <a href="#engine" className="hover:text-[var(--color-text-primary)] transition-colors">Engine</a>
          <a href="#errc" className="hover:text-[var(--color-text-primary)] transition-colors">Framework</a>
          <a href="#outputs" className="hover:text-[var(--color-text-primary)] transition-colors">Outputs</a>
          <Button size="md" style={{ backgroundColor: BLUESPACE_ACCENT, borderColor: BLUESPACE_ACCENT }}>
            Initialize
          </Button>
        </div>
        
        {/* Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-[var(--color-text-primary)]" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-[var(--color-surface)] border-b border-[var(--color-border)] p-6 flex flex-col gap-4">
          <a href="#engine" className="text-[var(--color-text-secondary)] font-mono">Engine</a>
          <a href="#errc" className="text-[var(--color-text-secondary)] font-mono">Framework</a>
          <a href="#outputs" className="text-[var(--color-text-secondary)] font-mono">Outputs</a>
          <Button style={{ backgroundColor: BLUESPACE_ACCENT, borderColor: BLUESPACE_ACCENT }}>
            Initialize
          </Button>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-between px-6 border-b border-[var(--color-border)] overflow-hidden">
      <GridBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-2 mb-8">
          <div 
            className="inline-flex items-center gap-2 px-3 py-1 border w-fit"
            style={{ 
              borderColor: `${BLUESPACE_ACCENT}30`,
              backgroundColor: `${BLUESPACE_ACCENT}20`
            }}
          >
            <span 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: BLUESPACE_ACCENT }}
            ></span>
            <span 
              className="font-mono text-[10px] uppercase tracking-widest"
              style={{ color: BLUESPACE_ACCENT }}
            >
              System Online
            </span>
          </div>
        </div>

        <h1 className="font-sans font-black text-6xl md:text-8xl lg:text-[7rem] leading-[0.85] tracking-tighter text-[var(--color-text-primary)] mb-12">
          FIND THE SPACE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-text-secondary)] to-[var(--color-text-tertiary)]">NO ONE IS</span> <br />
          <span className="relative">
             FIGHTING FOR
             <div 
               className="absolute -bottom-2 left-0 w-full h-1"
               style={{ backgroundColor: BLUESPACE_ACCENT }}
             ></div>
          </span>
        </h1>

        <div className="flex flex-col md:flex-row gap-8 items-start md:items-end justify-between border-t border-[var(--color-border)] pt-8">
          <div className="max-w-xl">
            <p className="font-mono text-[var(--color-text-secondary)] text-sm md:text-base leading-relaxed mb-6">
              // BlueSpaceOS is a strategic discovery engine. We analyze competitive landscapes, identify non-customers, and reconstruct value propositions to build build-ready specs for uncontested markets.
            </p>
            <div className="flex gap-4">
              <Button 
                size="lg" 
                className="group relative overflow-hidden"
                style={{ backgroundColor: BLUESPACE_ACCENT, borderColor: BLUESPACE_ACCENT }}
              >
                <span className="relative z-10 flex items-center gap-2 font-mono text-sm uppercase tracking-widest">
                  Start Discovery <ArrowRight size={16} />
                </span>
              </Button>
              <Button variant="ghost" size="lg" className="font-mono text-sm uppercase tracking-widest">
                View Demo
              </Button>
            </div>
          </div>

          <GlassPanel className="hidden lg:block p-4 w-64" elevated>
             <div className="flex justify-between items-center mb-4 border-b border-[var(--color-border)] pb-2">
               <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">MARKET_STATUS</span>
               <span className="font-mono text-[10px] text-red-500">SATURATED</span>
             </div>
             <div className="space-y-2">
                <div className="h-1 w-full bg-[var(--color-surface)] overflow-hidden">
                  <div className="h-full bg-red-500 w-[85%]"></div>
                </div>
                <div className="flex justify-between font-mono text-[10px] text-[var(--color-text-tertiary)]">
                  <span>COMPETITION</span>
                  <span>85%</span>
                </div>
                
                <div className="h-1 w-full bg-[var(--color-surface)] overflow-hidden mt-4">
                  <div 
                    className="h-full w-[12%] animate-pulse"
                    style={{ backgroundColor: BLUESPACE_ACCENT }}
                  ></div>
                </div>
                 <div className="flex justify-between font-mono text-[10px]" style={{ color: BLUESPACE_ACCENT }}>
                  <span>OPPORTUNITY</span>
                  <span>12%</span>
                </div>
             </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
};

const Marquee = () => {
  return (
    <div className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-4 overflow-hidden flex whitespace-nowrap relative z-20">
      <div className="animate-marquee flex gap-12 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-tertiary)] items-center">
        {Array(10).fill("").map((_, i) => (
          <React.Fragment key={i}>
            <span>Analyzing Gaps</span>
            <span style={{ color: BLUESPACE_ACCENT }} className="mx-2">+++</span>
            <span>Identifying Non-Customers</span>
            <span style={{ color: BLUESPACE_ACCENT }} className="mx-2">+++</span>
            <span>Reconstructing Value</span>
            <span style={{ color: BLUESPACE_ACCENT }} className="mx-2">+++</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, highlight }: {
  icon: any;
  title: string;
  description: string;
  highlight?: string;
}) => (
  <div className="group border-r border-b border-[var(--color-border)] p-8 md:p-12 hover:bg-[var(--color-surface)] hover:border-[var(--color-border-strong)] transition-all duration-500 relative overflow-hidden" style={{ boxShadow: 'none' }}
       onMouseEnter={(e) => {
         e.currentTarget.style.boxShadow = `0 0 15px rgba(37, 99, 235, 0.3)`;
       }}
       onMouseLeave={(e) => {
         e.currentTarget.style.boxShadow = 'none';
       }}
  >
    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
       <Icon className="text-[var(--color-text-tertiary)] w-24 h-24 opacity-20 rotate-12 transform translate-x-4 -translate-y-4" />
    </div>
    
    <div className="relative z-10">
      <div 
        className="w-12 h-12 border bg-[var(--color-surface-elevated)] flex items-center justify-center mb-6 transition-all"
        style={{
          borderColor: 'var(--color-border)',
        }}
      >
        <Icon className="text-[var(--color-text-primary)] transition-colors" size={20} />
      </div>
      <h3 className="font-sans font-bold text-2xl text-[var(--color-text-primary)] mb-4 uppercase tracking-tight">
        {title}
      </h3>
      <p className="font-mono text-sm text-[var(--color-text-secondary)] leading-relaxed mb-6 border-l-2 border-[var(--color-border)] pl-4">
        {description}
      </p>
      {highlight && (
        <div 
          className="inline-block px-2 py-1 border text-[10px] font-mono uppercase tracking-wider"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: BLUESPACE_ACCENT
          }}
        >
          {highlight}
        </div>
      )}
    </div>
  </div>
);

const EngineSection = () => {
  const features = [
    {
      icon: Compass,
      title: "Landscape Scanner",
      description: "Maps existing competitors and plots their value curves. See exactly where the market is crowded and where the silence is.",
      highlight: "Live Crawler"
    },
    {
      icon: Ghost,
      title: "Non-Customer AI",
      description: "Identifies the three tiers of non-customers. Who is refusing your industry? Who is exploring it? Who hasn't even thought of it?",
      highlight: "Audience Discovery"
    },
    {
      icon: Search,
      title: "Job Investigator",
      description: "Uncovers the underlying 'jobs-to-be-done'. Move beyond demographics into the functional, emotional, and social drivers.",
      highlight: "JTBD Framework"
    },
    {
      icon: Layers,
      title: "Gap Analysis",
      description: "Algorithmic identification of market voids. Visualizes heatmaps of over-served and under-served needs.",
      highlight: "Opportunity Scoring"
    },
    {
      icon: Cpu,
      title: "MVP Architect",
      description: "Transforms insights into build-ready specs. Generates user stories and technical requirements automatically.",
      highlight: "Generative Spec"
    },
    {
      icon: Grid,
      title: "Opportunity Scoring",
      description: "AI-powered quantification of market attractiveness. Scores every identified gap by demand, accessibility, and defensibility.",
      highlight: "Confidence Score"
    }
  ];

  return (
    <section id="engine" className="py-20 bg-[var(--color-bg)] relative overflow-hidden">
      <Scanline />
      <Noise />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="font-sans font-black text-4xl md:text-5xl text-[var(--color-text-primary)] max-w-2xl leading-none mb-12">
          WE DIG DEEP INTO THE <span className="text-stroke text-transparent" style={{ WebkitTextStroke: '1px var(--color-text-primary)' }}>DATA NO ONE ELSE</span> IS LOOKING AT.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
          {features.map((feature, i) => (
            <FeatureCard key={i} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ERRCGrid = () => {
  const [active, setActive] = useState('create');
  
  const quadrants = {
    eliminate: {
      color: "text-red-500",
      borderColor: "border-red-500",
      bg: "bg-red-500/10",
      icon: X,
      title: "Eliminate",
      desc: "Factors the industry takes for granted that should be eliminated.",
      stat: "-45% Cost"
    },
    reduce: {
      color: "text-yellow-500",
      borderColor: "border-yellow-500",
      bg: "bg-yellow-500/10",
      icon: ArrowRight,
      title: "Reduce",
      desc: "Factors that should be reduced well below the industry's standard.",
      stat: "Simplified"
    },
    raise: {
      color: "text-green-500",
      borderColor: "border-green-500",
      bg: "bg-green-500/10",
      icon: ArrowRight,
      title: "Raise",
      desc: "Factors that should be raised well above the industry's standard.",
      stat: "Top Tier"
    },
    create: {
      color: "text-blue-500",
      borderColor: "border-blue-500",
      bg: "bg-blue-500/10",
      icon: Zap,
      title: "Create",
      desc: "Factors that the industry has never offered.",
      stat: "New Value"
    }
  };

  return (
    <section id="errc" className="bg-[var(--color-surface)] border-b border-[var(--color-border)] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-sans font-black text-4xl md:text-6xl text-[var(--color-text-primary)] mb-6">
          THE <span style={{ color: BLUESPACE_ACCENT }}>ERRC</span> FRAMEWORK
        </h2>
        <p className="font-mono text-[var(--color-text-secondary)] mb-8 max-w-md">
          To create a blue ocean, you must break the trade-off between value and cost. Our platform guides you through the four actions framework to reconstruct market boundaries.
        </p>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
          <div>
            <div className="space-y-4">
              {Object.entries(quadrants).map(([key, data]) => (
                <div 
                  key={key}
                  onMouseEnter={() => setActive(key)}
                  className={`cursor-pointer p-4 border-l-2 transition-all duration-300 ${active === key ? `${data.borderColor} bg-[var(--color-surface-glass)]` : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-sans font-bold text-xl uppercase ${active === key ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-tertiary)]'}`}>{data.title}</h4>
                    <data.icon size={18} className={active === key ? data.color : 'text-[var(--color-text-tertiary)]'} />
                  </div>
                  <div className={`overflow-hidden transition-all duration-300 ${active === key ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="font-mono text-xs text-[var(--color-text-secondary)]">{data.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-square max-w-md mx-auto w-full">
            {/* The Visual Grid */}
            <div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-2">
              {Object.entries(quadrants).map(([key, data]) => (
                <GlassPanel
                  key={key}
                  className={`relative flex flex-col justify-between p-6 transition-all duration-500 ${active === key ? data.bg : ''}`}
                >
                   <div className={`absolute top-2 right-2 font-mono text-[10px] ${data.color} border border-current px-1`}>
                     {key.toUpperCase()}
                   </div>
                   <div className="mt-auto">
                     <span className={`font-black text-3xl md:text-4xl ${active === key ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-tertiary)]'}`}>
                       {data.stat}
                     </span>
                   </div>
                </GlassPanel>
              ))}
            </div>
            {/* Center Connector */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-full flex items-center justify-center z-20">
              <div 
                className="w-2 h-2 rounded-full animate-ping"
                style={{ backgroundColor: BLUESPACE_ACCENT }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Outputs = () => {
  return (
    <section id="outputs" className="py-20 bg-[var(--color-bg)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 mb-16 items-end">
          <h2 className="font-sans font-black text-4xl md:text-6xl text-[var(--color-text-primary)] max-w-2xl">
            INTELLIGENCE <br/>
            DELIVERED <span className="font-serif italic" style={{ color: BLUESPACE_ACCENT }}>YOUR WAY</span>.
          </h2>
          <p className="font-mono text-[var(--color-text-secondary)] text-sm max-w-sm pb-2">
            Raw data is useless. We package insights into formats that your team, stakeholders, and investors can actually consume.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <GlassPanel className="p-6 flex flex-col justify-between h-64 hover:border-[var(--color-border-strong)] transition-colors group" elevated>
            <div className="flex justify-between items-start">
              <FileText className="text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)] transition-colors" />
              <span className="font-mono text-[10px] bg-[var(--color-surface)] text-[var(--color-text-secondary)] px-2 py-1 rounded">PDF / MD</span>
            </div>
            <div>
              <h3 className="text-[var(--color-text-primary)] font-bold text-lg mb-1">Strategic Report</h3>
              <p className="text-[var(--color-text-tertiary)] text-xs font-mono">Deep dive executive summary with charts and citation.</p>
            </div>
          </GlassPanel>

           {/* Card 2 */}
           <GlassPanel className="p-6 flex flex-col justify-between h-64 hover:border-[var(--color-border-strong)] transition-colors group" elevated>
            <div className="flex justify-between items-start">
              <Mic className="text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)] transition-colors" />
              <span className="font-mono text-[10px] bg-[var(--color-surface)] text-[var(--color-text-secondary)] px-2 py-1 rounded">MP3</span>
            </div>
            <div>
              <h3 className="text-[var(--color-text-primary)] font-bold text-lg mb-1">Audio Briefing</h3>
              <p className="text-[var(--color-text-tertiary)] text-xs font-mono">15-minute synthesized podcast for on-the-go founders.</p>
            </div>
          </GlassPanel>

           {/* Card 3 */}
           <GlassPanel className="p-6 flex flex-col justify-between h-64 hover:border-[var(--color-border-strong)] transition-colors group" elevated>
            <div className="flex justify-between items-start">
              <Play className="text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)] transition-colors" />
              <span className="font-mono text-[10px] bg-[var(--color-surface)] text-[var(--color-text-secondary)] px-2 py-1 rounded">MP4</span>
            </div>
            <div>
              <h3 className="text-[var(--color-text-primary)] font-bold text-lg mb-1">Video Breakdown</h3>
              <p className="text-[var(--color-text-tertiary)] text-xs font-mono">Visual walkthrough of the landscape and opportunity gaps.</p>
            </div>
          </GlassPanel>

           {/* Card 4 */}
           <GlassPanel className="p-6 flex flex-col justify-between h-64 hover:border-[var(--color-border-strong)] transition-colors group" elevated>
            <div className="flex justify-between items-start">
              <Box className="text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)] transition-colors" />
              <span className="font-mono text-[10px] bg-[var(--color-surface)] text-[var(--color-text-secondary)] px-2 py-1 rounded">JSON / PRD</span>
            </div>
            <div>
              <h3 className="text-[var(--color-text-primary)] font-bold text-lg mb-1">Build Specs</h3>
              <p className="text-[var(--color-text-tertiary)] text-xs font-mono">MVP requirements, user stories, and roadmap ready for Jira.</p>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
};

const BuildReady = () => {
  return (
    <section 
      className="border-y py-24 px-6 text-white overflow-hidden relative"
      style={{ 
        backgroundColor: BLUESPACE_ACCENT,
        borderColor: BLUESPACE_ACCENT
      }}
    >
      <div className="absolute top-0 left-0 w-full h-full opacity-10 font-mono text-9xl font-black leading-none pointer-events-none select-none overflow-hidden whitespace-nowrap">
        SHIP SHIP SHIP SHIP SHIP
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-block border px-4 py-1 rounded-full backdrop-blur mb-6" style={{ borderColor: '#60a5fa', backgroundColor: '#1e40af80' }}>
          <span className="font-mono text-xs uppercase tracking-widest">From Thought to Spec</span>
        </div>
        <h2 className="font-sans font-black text-5xl md:text-7xl mb-8 tracking-tighter">
          STOP GUESSING. <br/> START BUILDING.
        </h2>
        <p className="font-mono text-blue-100 mb-10 max-w-xl mx-auto">
          You don't just get a strategy. You get the Product Requirements Document (PRD), the MVP Feature List, and the Launch Roadmap.
        </p>
        <Button 
          size="lg"
          className="bg-black text-white border-black hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 shadow-xl font-mono text-sm uppercase tracking-widest"
        >
          Get Early Access
        </Button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[var(--color-bg)] pt-20 pb-10 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-6">
            <div 
              className="w-6 h-6 flex items-center justify-center"
              style={{ backgroundColor: BLUESPACE_ACCENT }}
            >
              <Terminal size={12} className="text-white" />
            </div>
            <span className="font-sans font-black text-[var(--color-text-primary)] text-lg tracking-tighter">
              BlueSpace<span style={{ color: BLUESPACE_ACCENT }}>OS</span>
            </span>
          </div>
          <p className="font-mono text-xs text-[var(--color-text-tertiary)] leading-relaxed mb-6">
            A strategic discovery engine for founders seeking uncontested market space. 
            <br/><br/>
            Houston, TX / Cloud
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)] transition-colors cursor-pointer">X</div>
            <div className="w-8 h-8 border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)] transition-colors cursor-pointer">In</div>
            <div className="w-8 h-8 border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)] transition-colors cursor-pointer">Git</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 md:gap-24">
          <div>
            <h4 
              className="font-mono text-xs uppercase tracking-widest mb-6"
              style={{ color: BLUESPACE_ACCENT }}
            >
              Platform
            </h4>
            <ul className="space-y-4 font-mono text-xs text-[var(--color-text-secondary)]">
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">Landscape Analysis</li>
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">Gap Finder</li>
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">ERRC Grid</li>
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">Bespoke Reports</li>
            </ul>
          </div>
          <div>
            <h4 
              className="font-mono text-xs uppercase tracking-widest mb-6"
              style={{ color: BLUESPACE_ACCENT }}
            >
              Company
            </h4>
            <ul className="space-y-4 font-mono text-xs text-[var(--color-text-secondary)]">
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">Manifesto</li>
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">Pricing</li>
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">Login</li>
              <li className="hover:text-[var(--color-text-primary)] cursor-pointer">Contact</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-between items-center text-[var(--color-text-tertiary)] font-mono text-[10px]">
        <p>© 2026 BLUESPACE OS. SYSTEM READY.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span>PRIVACY_PROTOCOL</span>
          <span>TERMS_OF_ENGAGEMENT</span>
        </div>
      </div>
    </footer>
  );
};

const BlueSpaceApp = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="bg-[var(--color-bg)] min-h-screen text-[var(--color-text-primary)] selection:text-white font-sans scroll-smooth" style={{ selectionBackgroundColor: BLUESPACE_ACCENT }}>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        ::selection {
          background-color: ${BLUESPACE_ACCENT};
          color: white;
        }
      `}</style>
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Scanline />
      <Noise />
      
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <EngineSection />
        <ERRCGrid />
        <Outputs />
        <BuildReady />
      </main>
      
      <Footer />
    </div>
  );
};

export default BlueSpaceApp;