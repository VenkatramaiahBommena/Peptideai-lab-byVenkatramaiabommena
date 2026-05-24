import React, { useState, useEffect } from 'react';
import { 
  Dna, Activity, Search, Zap, Layers, Beaker, 
  Database, Network, Fingerprint, Upload, Download, 
  MessageSquare, Menu, X, ArrowRight, ChevronRight,
  ShieldAlert, Sparkles, CheckCircle2, ChevronDown, 
  Play, BarChart2, Cpu, FileText, Github, Linkedin, Mail
} from 'lucide-react';

// --- CUSTOM STYLES FOR ANIMATIONS & GLOWS ---
const customStyles = `
  @keyframes spin-slow {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  @keyframes pulse-glow {
    0%, 100% { opacity: 0.5; filter: blur(20px); }
    50% { opacity: 0.8; filter: blur(30px); }
  }
  @keyframes typing {
    from { width: 0 }
    to { width: 100% }
  }
  .animate-spin-slow {
    animation: spin-slow 20s linear infinite;
  }
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  .animate-pulse-glow {
    animation: pulse-glow 4s ease-in-out infinite;
  }
  .glass-card {
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(56, 189, 248, 0.1);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  }
  .glass-card:hover {
    border-color: rgba(56, 189, 248, 0.4);
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.15);
  }
  .neon-text {
    text-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
  }
  .neon-text-purple {
    text-shadow: 0 0 10px rgba(168, 85, 247, 0.5);
  }
  .typing-effect {
    overflow: hidden;
    white-space: nowrap;
    border-right: 2px solid #38bdf8;
    animation: typing 2s steps(40, end), blink-caret .75s step-end infinite;
  }
  @keyframes blink-caret {
    from, to { border-color: transparent }
    50% { border-color: #38bdf8; }
  }
  /* Custom Scrollbar */
  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: #020617; }
  ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #334155; }
`;

// --- MOCK DATA ---
const PEPTIDE_AMINO_ACIDS = "ACDEFGHIKLMNPQRSTVWY";
const RESEARCH_IDEAS = [
  "Investigating targeted cell-penetrating peptides for precise CRISPR-Cas9 delivery in solid tumors.",
  "De novo design of antimicrobial peptides combating multidrug-resistant Acinetobacter baumannii.",
  "Engineering stability-enhanced antiviral peptides blocking viral fusion proteins.",
  "Developing self-assembling peptide hydrogels for sustained localized drug release.",
  "Identifying novel antifungal peptides from deep-sea extremophile genomic data."
];
const DATABASE_MOCK = [
  { id: "PEP-1042", sequence: "KLAKLAKKLAKLAK", type: "Antimicrobial", length: 14, score: 98.2 },
  { id: "PEP-2091", sequence: "GLLSVLGSVAKHVLPHVVPVIAEHL", type: "Antiviral", length: 25, score: 94.5 },
  { id: "PEP-3304", sequence: "RGGRLCYCRRRFCVCVGR", type: "Antifungal", length: 18, score: 91.1 },
  { id: "PEP-4011", sequence: "KLLLLKLLLLKLLLLKLLLLK", type: "Anticancer", length: 21, score: 89.7 },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Interaction States
  const [targetType, setTargetType] = useState('Antimicrobial');
  const [generatedSeq, setGeneratedSeq] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const [dockingSeq, setDockingSeq] = useState('>Seq_1\nKLAKLAK');
  const [isDocking, setIsDocking] = useState(false);
  const [dockingResult, setDockingResult] = useState(null);

  const [currentIdea, setCurrentIdea] = useState(RESEARCH_IDEAS[0]);
  const [isIdeaGenerating, setIsIdeaGenerating] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handlers
  const handleGenerateSequence = () => {
    setIsGenerating(true);
    setGeneratedSeq('');
    setTimeout(() => {
      const len = Math.floor(Math.random() * 15) + 10;
      let seq = '';
      for(let i=0; i<len; i++) {
        seq += PEPTIDE_AMINO_ACIDS.charAt(Math.floor(Math.random() * PEPTIDE_AMINO_ACIDS.length));
      }
      setGeneratedSeq(seq);
      setIsGenerating(false);
    }, 1500);
  };

  const handleDocking = () => {
    if(!dockingSeq) return;
    setIsDocking(true);
    setDockingResult(null);
    setTimeout(() => {
      setDockingResult({
        affinity: (Math.random() * -5 - 4).toFixed(2), // -4 to -9
        hBonds: Math.floor(Math.random() * 8) + 2,
        rmsd: (Math.random() * 2).toFixed(2),
        confidence: (Math.random() * 20 + 80).toFixed(1)
      });
      setIsDocking(false);
    }, 2500);
  };

  const handleGenerateIdea = () => {
    setIsIdeaGenerating(true);
    setTimeout(() => {
      const nextIdea = RESEARCH_IDEAS[Math.floor(Math.random() * RESEARCH_IDEAS.length)];
      setCurrentIdea(nextIdea);
      setIsIdeaGenerating(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-cyan-500/30">
      <style dangerouslySetInnerHTML={{ __html: customStyles }} />
      
      {/* Background Ornaments */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-900/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] rounded-full bg-blue-900/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
        
        {/* SVG Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-md border-b border-slate-800/50' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.4)]">
                <Dna className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Peptide<span className="text-cyan-400">AI</span> Lab</span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {['Platform', 'Discovery', 'Docking', 'Database', 'Pricing'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-300 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <button className="text-slate-300 hover:text-white text-sm font-medium">Log in</button>
              <button className="bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 px-5 py-2 rounded-full text-sm font-semibold hover:bg-cyan-500 hover:text-slate-900 transition-all shadow-[0_0_15px_rgba(56,189,248,0.2)] hover:shadow-[0_0_20px_rgba(56,189,248,0.6)]">
                Start Research
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 hover:text-white">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-20">
        
        {/* HERO SECTION */}
        <section id="platform" className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-8 animate-float">
              <Sparkles className="w-4 h-4" />
              <span>v2.0 Model Release: Enhanced Docking Accuracy</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Discover Novel Peptides Using <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 neon-text">
                Artificial Intelligence
              </span>
            </h1>
            
            <p className="mt-4 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
              Generate antimicrobial, antifungal, anticancer, and therapeutic peptide research ideas with state-of-the-art sequence prediction and automated docking analysis.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(56,189,248,0.4)]">
                <Play className="w-5 h-5 fill-current" /> Start Prediction
              </button>
              <button className="flex items-center justify-center gap-2 bg-slate-800/50 backdrop-blur border border-slate-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-700/50 transition-colors">
                <Dna className="w-5 h-5" /> Generate Sequence
              </button>
            </div>

            {/* Dashboard Preview Graphic */}
            <div className="mt-16 relative max-w-4xl mx-auto glass-card rounded-2xl p-2 md:p-4 border border-slate-700/50 transform perspective-1000 rotate-x-[5deg] hover:rotate-x-0 transition-transform duration-700 shadow-2xl">
              <div className="bg-[#0b1120] rounded-xl overflow-hidden border border-slate-800 flex flex-col md:flex-row">
                <div className="p-4 border-b md:border-b-0 md:border-r border-slate-800 w-full md:w-1/3 flex flex-col gap-4">
                  <div className="h-4 w-24 bg-slate-800 rounded animate-pulse" />
                  <div className="h-20 w-full bg-slate-800/50 rounded flex items-end p-2 gap-1">
                    {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                      <div key={i} className="flex-1 bg-cyan-500/50 rounded-t" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <div className="h-4 w-32 bg-slate-800 rounded animate-pulse" />
                  <div className="h-4 w-20 bg-slate-800 rounded animate-pulse" />
                </div>
                <div className="flex-1 p-6 flex items-center justify-center relative min-h-[200px]">
                  {/* Fake Molecule Visualization */}
                  <div className="relative w-32 h-32 animate-spin-slow">
                    <div className="absolute inset-0 border-4 border-cyan-500/30 rounded-full border-t-cyan-400" />
                    <div className="absolute inset-2 border-4 border-purple-500/30 rounded-full border-b-purple-400" style={{ animation: 'spin-slow 15s linear infinite reverse' }} />
                    <div className="absolute inset-1/2 w-4 h-4 -ml-2 -mt-2 bg-cyan-400 rounded-full shadow-[0_0_15px_#38bdf8]" />
                    <div className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 bg-purple-400 rounded-full shadow-[0_0_15px_#a855f7]" />
                    <div className="absolute bottom-4 right-2 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_#60a5fa]" />
                  </div>
                  <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono">RMSD: 1.24Å | Affinity: -8.5 kcal/mol</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI PEPTIDE GENERATOR BLOCK */}
        <section id="discovery" className="py-24 px-4 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">AI Sequence <span className="text-cyan-400">Generator</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Design novel peptide sequences optimized for specific therapeutic targets using our transformer-based generative models.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="glass-card p-8 rounded-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400"><Cpu className="w-6 h-6" /></div>
                  <h3 className="text-xl font-bold text-white">Generation Parameters</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Target Activity</label>
                    <select 
                      value={targetType}
                      onChange={(e) => setTargetType(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors appearance-none"
                    >
                      <option>Antimicrobial (AMP)</option>
                      <option>Anticancer (ACP)</option>
                      <option>Antiviral (AVP)</option>
                      <option>Cell-Penetrating (CPP)</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Max Length</label>
                      <input type="number" defaultValue={25} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Charge Target</label>
                      <input type="number" defaultValue={3} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500" />
                    </div>
                  </div>

                  <button 
                    onClick={handleGenerateSequence}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isGenerating ? <Activity className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                    {isGenerating ? 'Synthesizing...' : 'Generate Novel Sequence'}
                  </button>
                </div>
              </div>

              <div className="glass-card p-8 rounded-2xl h-full flex flex-col justify-center min-h-[300px] border-cyan-500/20">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Database className="w-4 h-4" /> Output Console
                </h4>
                
                <div className="bg-[#020617] rounded-xl p-6 font-mono text-sm h-full flex flex-col border border-slate-800 relative overflow-hidden">
                  {isGenerating ? (
                    <div className="flex flex-col items-center justify-center h-full text-cyan-500/50">
                      <Network className="w-12 h-12 animate-pulse mb-4" />
                      <span>Running deep generative model...</span>
                    </div>
                  ) : generatedSeq ? (
                    <div className="space-y-4">
                      <div className="text-slate-500">&gt; AI_Generated_Candidate_001 | Type: {targetType}</div>
                      <div className="text-cyan-400 text-xl tracking-widest break-all typing-effect">
                        {generatedSeq}
                      </div>
                      <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-4 mt-auto">
                        <div>
                          <span className="text-slate-500 text-xs">Pred. Probability</span>
                          <div className="text-green-400 font-bold">94.2%</div>
                        </div>
                        <div>
                          <span className="text-slate-500 text-xs">Est. Toxicity</span>
                          <div className="text-yellow-400 font-bold">Low</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-600">
                      Awaiting generation parameters...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PREDICTION SERVICES BLOCK */}
        <section className="py-24 px-4 bg-slate-900/30 border-y border-slate-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Multivariate <span className="text-purple-400">Activity Prediction</span></h2>
              <p className="text-slate-400 max-w-2xl">Upload a sequence to instantly evaluate its physicochemical properties and therapeutic potential across multiple specialized ML classifiers.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Antimicrobial (AMP)', score: 92, color: 'bg-cyan-500', icon: ShieldAlert },
                { title: 'Antifungal (AFP)', score: 78, color: 'bg-blue-500', icon: Beaker },
                { title: 'Antiviral (AVP)', score: 45, color: 'bg-purple-500', icon: Activity },
                { title: 'Toxicity Risk', score: 12, color: 'bg-red-500', icon: Fingerprint, invert: true },
                { title: 'Aqueous Solubility', score: 88, color: 'bg-green-500', icon: Layers },
                { title: 'Half-life Stability', score: 65, color: 'bg-yellow-500', icon: Network },
              ].map((item, i) => (
                <div key={i} className="glass-card p-6 rounded-xl hover:-translate-y-1 transition-transform cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-lg bg-slate-800 text-white group-hover:${item.color} transition-colors`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold text-white">{item.score}%</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-200 mb-2">{item.title}</h3>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div 
                      className={`${item.color} h-2 rounded-full`} 
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    {item.invert 
                      ? (item.score < 30 ? 'Favorable (Low risk)' : 'High Risk') 
                      : (item.score > 70 ? 'High Confidence' : 'Moderate/Low Confidence')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DOCKING SCORE ANALYSIS SECTION */}
        <section id="docking" className="py-24 px-4 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Molecular <span className="text-blue-400">Docking Simulation</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Fast, AI-accelerated blind docking to predict protein-peptide binding modes, affinity scores, and key interaction residues.</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8">
              {/* Input Panel */}
              <div className="lg:col-span-4 space-y-6">
                <div className="glass-card p-6 rounded-2xl">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-cyan-400" /> Input Configuration
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">Peptide Sequence (FASTA)</label>
                      <textarea 
                        value={dockingSeq}
                        onChange={(e) => setDockingSeq(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-cyan-300 font-mono text-sm h-32 focus:border-cyan-500 focus:outline-none resize-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">Target Receptor (PDB ID)</label>
                      <div className="flex gap-2">
                        <input type="text" defaultValue="1XYZ" className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500 focus:outline-none uppercase" />
                        <button className="bg-slate-800 p-2 rounded-lg hover:bg-slate-700 text-slate-300 transition-colors">
                          <Search className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <button 
                      onClick={handleDocking}
                      disabled={isDocking || !dockingSeq}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                    >
                      {isDocking ? <Activity className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                      Run Docking Analysis
                    </button>
                  </div>
                </div>
              </div>

              {/* Visualization & Results Panel */}
              <div className="lg:col-span-8">
                <div className="glass-card rounded-2xl border border-slate-700/50 overflow-hidden h-full flex flex-col">
                  {/* Fake 3D Viewer Area */}
                  <div className="relative h-64 md:h-80 bg-gradient-to-b from-[#020617] to-slate-900 flex items-center justify-center border-b border-slate-800">
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-400">Style: Surface</span>
                      <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-400">Ligand: Sticks</span>
                    </div>
                    
                    {isDocking ? (
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin" />
                        <span className="text-cyan-400 animate-pulse text-sm">Calculating binding energy...</span>
                      </div>
                    ) : dockingResult ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        {/* Abstract Representation of docked molecule */}
                        <div className="relative w-48 h-48 animate-float">
                           {/* Protein Surface Mock */}
                           <div className="absolute inset-0 bg-slate-800/80 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-sm opacity-50 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]" />
                           {/* Peptide Mock */}
                           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-8 border-b-4 border-r-4 border-cyan-400 rounded-full transform rotate-12 drop-shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-purple-500/20 rounded-full blur-md" />
                           {/* H-bonds mock */}
                           <svg className="absolute inset-0 w-full h-full pointer-events-none">
                             <line x1="50%" y1="50%" x2="30%" y2="70%" stroke="#eab308" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                             <line x1="60%" y1="50%" x2="70%" y2="30%" stroke="#eab308" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                           </svg>
                        </div>
                      </div>
                    ) : (
                      <div className="text-slate-600 flex flex-col items-center gap-2">
                        <Upload className="w-8 h-8 opacity-50" />
                        <span>Ready for submission</span>
                      </div>
                    )}

                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 transition-colors" title="Download Report">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Metrics Area */}
                  <div className="p-6 bg-[#0B1121]">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Docking Metrics</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                        <div className="text-slate-500 text-xs mb-1">Binding Affinity</div>
                        <div className={`text-xl font-bold ${dockingResult ? 'text-green-400' : 'text-slate-600'}`}>
                          {dockingResult ? `${dockingResult.affinity} ` : '-- '}
                          <span className="text-xs font-normal">kcal/mol</span>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                        <div className="text-slate-500 text-xs mb-1">Hydrogen Bonds</div>
                        <div className={`text-xl font-bold ${dockingResult ? 'text-white' : 'text-slate-600'}`}>
                          {dockingResult ? dockingResult.hBonds : '--'}
                        </div>
                      </div>
                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                        <div className="text-slate-500 text-xs mb-1">RMSD</div>
                        <div className={`text-xl font-bold ${dockingResult ? 'text-white' : 'text-slate-600'}`}>
                          {dockingResult ? `${dockingResult.rmsd} ` : '-- '}
                          <span className="text-xs font-normal">Å</span>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                        <div className="text-slate-500 text-xs mb-1">AI Confidence</div>
                        <div className={`text-xl font-bold ${dockingResult ? 'text-cyan-400' : 'text-slate-600'}`}>
                          {dockingResult ? `${dockingResult.confidence}%` : '--'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW SECTION */}
        <section className="py-20 px-4 bg-slate-900/50 border-t border-slate-800/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-white mb-16">End-to-End <span className="text-cyan-400">Discovery Pipeline</span></h2>
            
            <div className="flex flex-col md:flex-row justify-between items-center relative">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 z-0">
                <div className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 w-2/3 animate-pulse" />
              </div>

              {[
                { title: 'Input/Target', icon: Database },
                { title: 'AI Generation', icon: Cpu },
                { title: 'Property Pred.', icon: BarChart2 },
                { title: '3D Docking', icon: Network },
                { title: 'Report & Export', icon: FileText },
              ].map((step, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center mb-8 md:mb-0 bg-slate-900/80 md:bg-transparent p-4 rounded-xl md:p-0">
                  <div className="w-16 h-16 rounded-full bg-[#020617] border-2 border-slate-700 flex items-center justify-center text-slate-400 shadow-xl mb-4 group hover:border-cyan-500 hover:text-cyan-400 transition-colors">
                    <step.icon className="w-7 h-7" />
                  </div>
                  <div className="text-sm font-bold text-slate-300 text-center">Step {idx + 1}</div>
                  <div className="text-xs text-slate-500 text-center mt-1">{step.title}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESEARCH IDEA GENERATOR */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden border-purple-500/30">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-cyan-600/20 rounded-full blur-[80px]" />
            
            <Sparkles className="w-12 h-12 text-purple-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-6">Need a Research Topic?</h2>
            
            <div className="min-h-[100px] flex items-center justify-center mb-8">
              {isIdeaGenerating ? (
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" />
                  <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              ) : (
                <p className="text-xl md:text-2xl text-slate-300 italic font-medium max-w-2xl">
                  "{currentIdea}"
                </p>
              )}
            </div>
            
            <button 
              onClick={handleGenerateIdea}
              disabled={isIdeaGenerating}
              className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-full font-bold transition-colors shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              Generate New Concept
            </button>
          </div>
        </section>

        {/* PEPTIDE DATABASE PREVIEW */}
        <section id="database" className="py-24 px-4 bg-slate-900/30">
          <div className="max-w-7xl mx-auto">
             <div className="flex justify-between items-end mb-8">
               <div>
                  <h2 className="text-3xl font-bold text-white mb-2">Curated <span className="text-cyan-400">Database</span></h2>
                  <p className="text-slate-400 text-sm">Explore validated sequences and AI-generated candidates.</p>
               </div>
               <button className="text-cyan-400 text-sm flex items-center gap-1 hover:text-cyan-300 transition-colors">
                 View All <ArrowRight className="w-4 h-4" />
               </button>
             </div>

             <div className="glass-card rounded-xl overflow-hidden border border-slate-700/50">
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm">
                   <thead className="bg-slate-800/50 text-slate-300 uppercase text-xs">
                     <tr>
                       <th className="px-6 py-4 font-semibold">ID</th>
                       <th className="px-6 py-4 font-semibold">Sequence</th>
                       <th className="px-6 py-4 font-semibold">Classification</th>
                       <th className="px-6 py-4 font-semibold">Length</th>
                       <th className="px-6 py-4 font-semibold">AI Score</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-800/50">
                     {DATABASE_MOCK.map((row) => (
                       <tr key={row.id} className="hover:bg-slate-800/30 transition-colors">
                         <td className="px-6 py-4 font-mono text-cyan-400">{row.id}</td>
                         <td className="px-6 py-4 font-mono text-slate-300">{row.sequence}</td>
                         <td className="px-6 py-4">
                           <span className="px-2 py-1 bg-slate-800 rounded-md text-xs border border-slate-700">
                             {row.type}
                           </span>
                         </td>
                         <td className="px-6 py-4 text-slate-400">{row.length} aa</td>
                         <td className="px-6 py-4">
                           <div className="flex items-center gap-2">
                             <div className="w-16 h-1.5 bg-slate-800 rounded-full">
                               <div className="h-full bg-green-500 rounded-full" style={{ width: `${row.score}%` }} />
                             </div>
                             <span className="text-slate-300">{row.score}</span>
                           </div>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             </div>
          </div>
        </section>

        {/* TECH STACK & TOOLS */}
        <section className="py-20 px-4 border-b border-slate-800/50">
          <div className="max-w-5xl mx-auto text-center">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">Powered by Industry-Standard Tech</h3>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70">
              {['Python', 'PyTorch', 'TensorFlow', 'BioPython', 'AutoDock Vina', 'RDKit', 'React'].map((tech) => (
                <div key={tech} className="px-4 py-2 border border-slate-700 rounded-full bg-slate-800/50 text-slate-300 text-sm font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-4">Transparent <span className="text-cyan-400">Pricing</span></h2>
              <p className="text-slate-400">Accessible plans for students, researchers, and enterprise labs.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Basic */}
              <div className="glass-card p-8 rounded-2xl border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-2">Research Explorer</h3>
                <div className="text-3xl font-bold text-white mb-6">Free</div>
                <ul className="space-y-4 mb-8 text-sm text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 50 Sequence generations/mo</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Basic activity prediction</li>
                  <li className="flex items-center gap-2 text-slate-600"><CheckCircle2 className="w-4 h-4" /> No docking analysis</li>
                </ul>
                <button className="w-full py-2 rounded-lg border border-slate-600 hover:bg-slate-800 transition-colors">Sign Up</button>
              </div>
              
              {/* Pro */}
              <div className="glass-card p-8 rounded-2xl border border-cyan-500 relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(56,189,248,0.15)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
                <h3 className="text-xl font-bold text-white mb-2">Pro Scientist</h3>
                <div className="text-3xl font-bold text-white mb-6">$49<span className="text-sm text-slate-400 font-normal">/mo</span></div>
                <ul className="space-y-4 mb-8 text-sm text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Unlimited generations</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Advanced prediction models</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 100 Docking simulations/mo</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Downloadable PDF reports</li>
                </ul>
                <button className="w-full py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-colors">Start Free Trial</button>
              </div>

              {/* Enterprise */}
              <div className="glass-card p-8 rounded-2xl border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-2">Biotech Enterprise</h3>
                <div className="text-3xl font-bold text-white mb-6">Custom</div>
                <ul className="space-y-4 mb-8 text-sm text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Dedicated compute cluster</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> API Access</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Private model fine-tuning</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Priority support</li>
                </ul>
                <button className="w-full py-2 rounded-lg border border-slate-600 hover:bg-slate-800 transition-colors">Contact Sales</button>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#020617] border-t border-slate-800 pt-16 pb-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Dna className="w-6 h-6 text-cyan-500" />
              <span className="text-xl font-bold text-white tracking-tight">PeptideAI Lab</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm mb-6">
              Accelerating peptide drug discovery through artificial intelligence, machine learning, and advanced molecular simulations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Sequence Generator</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Activity Prediction</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Molecular Docking</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Peptide Database</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Research Papers</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Blog</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center border-t border-slate-800/50 pt-8 text-sm text-slate-500">
          © {new Date().getFullYear()} PeptideAI Lab. Built for the future of biotech.
        </div>
      </footer>

      {/* FLOATING AI ASSISTANT */}
      <div className="fixed bottom-6 right-6 z-50">
        {chatOpen && (
          <div className="absolute bottom-16 right-0 w-80 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col mb-4 origin-bottom-right transition-all">
            <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-white font-bold text-sm">Lab Assistant</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-white/80 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-4 h-64 overflow-y-auto bg-[#0b1120] text-sm text-slate-300 space-y-4">
              <div className="bg-slate-800 p-3 rounded-lg rounded-tl-none border border-slate-700 max-w-[85%]">
                Hello! I can help you set up docking parameters or explain prediction metrics. How can I assist your research today?
              </div>
            </div>
            <div className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
              <input type="text" placeholder="Ask about peptides..." className="flex-1 bg-slate-800 border border-slate-700 rounded p-2 text-xs text-white focus:outline-none focus:border-cyan-500" />
              <button className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:scale-110 transition-transform"
        >
          {chatOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}