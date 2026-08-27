import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  Sparkles, 
  ShieldAlert, 
  Zap, 
  Feather, 
  Cpu, 
  Flame, 
  Copy, 
  Check, 
  Bookmark,
  Layers,
  HelpCircle,
  Smartphone
} from 'lucide-react';
import { GDD_SECTIONS, GDD_PUNCTUATION_EFFECTS } from '../data/gddContent';
import { TYPEWRITER_CLASSES } from '../data/typewriterClasses';
import { soundManager } from '../services/audioEngine';

interface GDDViewerProps {
  onGoToCombat?: () => void;
  onGoToArmory?: () => void;
  onOpenAndroidModal?: () => void;
}

export const GDDViewer: React.FC<GDDViewerProps> = ({ onGoToCombat, onGoToArmory, onOpenAndroidModal }) => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>('executive_summary');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Overview', 'Core Combat', 'Game Modes', 'Typewriter Roster', 'Mobile Ergonomics', 'Economy & Live Ops'];

  const filteredSections = GDD_SECTIONS.filter((sec) => {
    const matchesCat = activeCategory === 'All' || sec.category === activeCategory;
    const matchesSearch = 
      sec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sec.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (sec.contentMarkdown && sec.contentMarkdown.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const activeSection = GDD_SECTIONS.find((s) => s.id === selectedSectionId) || GDD_SECTIONS[0];

  const handleCopyGDD = () => {
    const fullText = GDD_SECTIONS.map((s) => `${s.title}\n\n${s.contentMarkdown}`).join('\n\n---\n\n');
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    soundManager.playCarriageBell();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadMarkdown = () => {
    const fullText = `# TYPE CLASH: BATTLE OF THE KEYS\n## Comprehensive Game Design Document (GDD)\n\n` + 
      GDD_SECTIONS.map((s) => s.contentMarkdown).join('\n\n---\n\n');
    
    const blob = new Blob([fullText], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Type_Clash_Battle_of_the_Keys_GDD.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    soundManager.playCarriageBell();
  };

  const testPunctuationSound = (char: string) => {
    soundManager.playKeyStroke(char);
    if (char === '!') soundManager.playCriticalImpact();
    if (char === '@') soundManager.playShieldDeflect();
    if (char === '#') soundManager.playSteamHiss();
    if (char === '$') soundManager.playUltimateCast();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Hero Header Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/70 p-6 md:p-8 mb-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-32 w-64 h-64 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Official Game Design Document & Architecture Spec</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
              Type Clash: <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-amber-200 to-cyan-400">Battle of the Keys</span>
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              A real-time multiplayer typing combat fighter uniting high-pressure steampunk mechanics with razor-sharp cyberpunk neon optics. Featuring sentient Typewriter classes, dynamic WPM damage scaling, and multi-player arena combat.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {onOpenAndroidModal && (
              <button
                onClick={() => {
                  soundManager.playCarriageBell();
                  onOpenAndroidModal();
                }}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-stone-950 font-bold text-sm shadow-lg shadow-emerald-950/60 transition-all cursor-pointer active:scale-95"
              >
                <Smartphone className="w-4 h-4 text-stone-950" />
                <span>Android APK & Install</span>
              </button>
            )}
            <button
              onClick={onGoToCombat}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-sm shadow-lg shadow-amber-950/60 transition-all cursor-pointer active:scale-95"
            >
              <Flame className="w-4 h-4 text-stone-950" />
              <span>Launch Combat Arena</span>
            </button>
            <button
              onClick={handleDownloadMarkdown}
              className="flex items-center space-x-2 px-3.5 py-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700 text-sm font-medium transition-all active:scale-95"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>Export GDD (.md)</span>
            </button>
            <button
              onClick={handleCopyGDD}
              className="flex items-center space-x-2 px-3.5 py-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700 text-sm font-medium transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
              <span>{copied ? 'Copied Full Spec!' : 'Copy Spec'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main GDD Body: Sidebar Navigation + Content Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Nav & Search (4 Columns) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search design rules, formulas, classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-stone-900/90 border border-stone-800 rounded-xl text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  soundManager.playKeyStroke('tab');
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-900/80 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Section List */}
          <div className="space-y-2">
            {filteredSections.map((section) => {
              const isSelected = selectedSectionId === section.id;
              return (
                <div
                  key={section.id}
                  onClick={() => {
                    setSelectedSectionId(section.id);
                    soundManager.playKeyStroke('enter');
                  }}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-950/80 to-stone-900 border-amber-500/50 shadow-md shadow-amber-950/40'
                      : 'bg-stone-900/60 hover:bg-stone-900 border-stone-800/80 text-stone-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/80">
                      {section.category}
                    </span>
                    {isSelected && <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                  </div>
                  <h3 className={`text-sm font-bold ${isSelected ? 'text-stone-100' : 'text-stone-300'}`}>
                    {section.title}
                  </h3>
                  <p className="text-xs text-stone-400 line-clamp-2 mt-1 leading-snug">
                    {section.summary}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick Punctuation Combat Matrix Card */}
          <div className="p-4 rounded-xl border border-stone-800 bg-stone-900/80 space-y-3 mt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-amber-300 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Punctuation Combat Matrix
              </span>
              <span className="text-[10px] text-stone-500 font-mono">Audio Test</span>
            </div>
            <div className="space-y-2">
              {GDD_PUNCTUATION_EFFECTS.map((item) => (
                <div
                  key={item.char}
                  onClick={() => testPunctuationSound(item.char)}
                  className="flex items-center justify-between p-2 rounded-lg bg-stone-950 border border-stone-800/80 hover:border-amber-500/40 cursor-pointer transition-all group"
                >
                  <div className="flex items-center space-x-2.5">
                    <span
                      style={{ color: item.color, borderColor: item.color }}
                      className="w-6 h-6 rounded flex items-center justify-center font-mono font-bold text-sm bg-stone-900 border"
                    >
                      {item.char}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-stone-200 group-hover:text-amber-300">
                        {item.name.split(':')[1] || item.name}
                      </div>
                      <div className="text-[10px] text-stone-400">{item.combatImpact}</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono opacity-0 group-hover:opacity-100">Play ▶</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Detail Content Reader (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="p-6 md:p-8 rounded-2xl border border-stone-800 bg-stone-900/90 shadow-xl space-y-6">
            
            {/* Header info */}
            <div className="border-b border-stone-800 pb-4">
              <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono uppercase tracking-wider mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Section Specification • {activeSection.category}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100">
                {activeSection.title}
              </h2>
              <p className="text-sm text-stone-300 mt-1">{activeSection.summary}</p>
            </div>

            {/* Custom Interactive Elements for specific sections */}
            {activeSection.id === 'combat_mechanics' && (
              <div className="p-5 rounded-xl border border-amber-500/40 bg-gradient-to-br from-amber-950/40 to-stone-950 space-y-3 font-mono">
                <div className="text-xs uppercase text-amber-400 font-bold tracking-widest flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> Live Formula Engine
                </div>
                <div className="bg-stone-950/90 p-4 rounded-lg border border-amber-900/60 text-sm sm:text-base text-amber-200 overflow-x-auto">
                  <code>Damage = BasePower × (1 + WPM/100) × (Accuracy%)^1.5 × StreakMod × CritMod</code>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                  <div className="p-2.5 rounded bg-stone-900 border border-stone-800">
                    <span className="text-stone-400 block text-[10px]">60 WPM @ 100% Acc</span>
                    <span className="font-bold text-amber-400">1.60x Multiplier</span>
                  </div>
                  <div className="p-2.5 rounded bg-stone-900 border border-stone-800">
                    <span className="text-stone-400 block text-[10px]">100 WPM @ 100% Acc</span>
                    <span className="font-bold text-cyan-400">2.00x Multiplier</span>
                  </div>
                  <div className="p-2.5 rounded bg-stone-900 border border-stone-800">
                    <span className="text-stone-400 block text-[10px]">120 WPM @ 90% Acc</span>
                    <span className="font-bold text-purple-400">1.88x Multiplier</span>
                  </div>
                  <div className="p-2.5 rounded bg-stone-900 border border-stone-800">
                    <span className="text-stone-400 block text-[10px]">30+ Streak Overdrive</span>
                    <span className="font-bold text-emerald-400">2.00x Streak Cap</span>
                  </div>
                </div>
              </div>
            )}

            {activeSection.id === 'typewriter_roster' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {Object.values(TYPEWRITER_CLASSES).map((tw) => (
                  <div
                    key={tw.id}
                    className="p-4 rounded-xl border border-stone-800 bg-stone-950/70 space-y-2 hover:border-amber-500/40 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-stone-200 text-sm">{tw.name}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-900 text-amber-400 border border-stone-800">
                        {tw.title}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 line-clamp-2">{tw.lore}</p>
                    <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-stone-900">
                      <span className="text-stone-500">HP: <strong className="text-stone-300">{tw.baseHp}</strong></span>
                      <span className="text-stone-500">Armor: <strong className="text-amber-400">{tw.baseArmor}</strong></span>
                      <span className="text-stone-500">Crit: <strong className="text-cyan-400">{tw.critMultiplier}x</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Markdown Content Rendering */}
            <div className="prose prose-invert max-w-none text-stone-300 text-sm leading-relaxed space-y-4">
              {activeSection.contentMarkdown ? (
                activeSection.contentMarkdown.split('\n\n').map((block, idx) => {
                  if (block.startsWith('# ')) {
                    return <h1 key={idx} className="text-2xl font-black text-amber-400 border-b border-stone-800 pb-2">{block.replace('# ', '')}</h1>;
                  }
                  if (block.startsWith('### ')) {
                    return <h3 key={idx} className="text-lg font-bold text-amber-200 mt-4">{block.replace('### ', '')}</h3>;
                  }
                  if (block.startsWith('* ') || block.startsWith('- ')) {
                    return (
                      <ul key={idx} className="list-disc pl-5 space-y-1.5 text-stone-300">
                        {block.split('\n').map((line, lIdx) => (
                          <li key={lIdx} className="leading-snug">{line.replace(/^[*|-]\s+/, '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.startsWith('---')) {
                    return <hr key={idx} className="border-stone-800 my-4" />;
                  }
                  return <p key={idx} className="text-stone-300 leading-relaxed">{block}</p>;
                })
              ) : (
                <p className="text-stone-400">Section details loaded.</p>
              )}
            </div>

            {/* Bottom Call to Actions */}
            <div className="pt-6 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs text-stone-400">
                <HelpCircle className="w-4 h-4 text-amber-500" />
                <span>Ready to test the live mechanics described in this document?</span>
              </div>
              <div className="flex space-x-3">
                {onGoToArmory && (
                  <button
                    onClick={onGoToArmory}
                    className="px-3.5 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-semibold text-stone-200 transition-all cursor-pointer"
                  >
                    View Typewriter Classes →
                  </button>
                )}
                {onGoToCombat && (
                  <button
                    onClick={onGoToCombat}
                    className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-xs font-bold text-stone-950 transition-all shadow-md shadow-amber-950 cursor-pointer"
                  >
                    Launch Playable Battle →
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
