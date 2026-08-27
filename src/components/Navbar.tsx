import React from 'react';
import { 
  FileText, 
  Swords, 
  ShieldAlert, 
  Smartphone, 
  Sparkles, 
  Calculator, 
  Volume2, 
  VolumeX, 
  Flame,
  Radio
} from 'lucide-react';
import { soundManager } from '../services/audioEngine';

export type NavTab = 'gdd' | 'combat' | 'armory' | 'mobile_ui' | 'progression' | 'balance';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  soundTheme: 'mechanical' | 'cyber' | 'steampunk' | 'arcane';
  setSoundTheme: (theme: 'mechanical' | 'cyber' | 'steampunk' | 'arcane') => void;
  onOpenAndroidModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isMuted,
  setIsMuted,
  soundTheme,
  setSoundTheme,
  onOpenAndroidModal,
}) => {
  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundManager.setMuted(nextMute);
    if (!nextMute) {
      soundManager.playCarriageBell();
    }
  };

  const handleThemeChange = (theme: 'mechanical' | 'cyber' | 'steampunk' | 'arcane') => {
    setSoundTheme(theme);
    soundManager.setSoundTheme(theme);
    soundManager.playKeyStroke('!');
  };

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'gdd', label: 'GDD Specification', icon: <FileText className="w-4 h-4" /> },
    { id: 'combat', label: 'Playable Combat Arena', icon: <Swords className="w-4 h-4 text-amber-400" />, badge: 'LIVE' },
    { id: 'armory', label: 'Class Roster', icon: <ShieldAlert className="w-4 h-4 text-cyan-400" /> },
    { id: 'mobile_ui', label: 'Mobile Ergonomics', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'progression', label: 'Sound Lab & Cosmetics', icon: <Sparkles className="w-4 h-4 text-purple-400" /> },
    { id: 'balance', label: 'DPS & Math Sandbox', icon: <Calculator className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-stone-950/90 backdrop-blur-md border-b border-amber-900/40 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('gdd')}>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-600 to-amber-950 flex items-center justify-center border border-amber-500/50 shadow-lg shadow-amber-950/50">
              <Flame className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-base tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-cyan-300">
                  TYPE CLASH
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-widest bg-amber-900/60 text-amber-300 border border-amber-700/50">
                  GDD v2.4
                </span>
              </div>
              <p className="text-xs text-stone-400 font-mono hidden sm:block">Battle of the Keys • Steampunk Meets Cyberpunk</p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    soundManager.playKeyStroke('q');
                  }}
                  className={`relative flex items-center space-x-1.5 px-3 py-2 rounded-md text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-amber-950/70 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-900/50'
                      : 'text-stone-300 hover:text-white hover:bg-stone-900/70'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-red-600 text-white animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sound & Controls */}
          <div className="flex items-center space-x-2">
            {/* Audio Switch Profile Selector */}
            <div className="hidden lg:flex items-center bg-stone-900 border border-stone-800 rounded-lg p-0.5 text-xs">
              <span className="px-2 text-stone-400 text-[11px] font-mono flex items-center gap-1">
                <Radio className="w-3 h-3 text-amber-500" /> Switch:
              </span>
              {(['mechanical', 'cyber', 'steampunk', 'arcane'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => handleThemeChange(t)}
                  className={`px-2 py-1 rounded text-[11px] capitalize font-mono transition-all ${
                    soundTheme === t
                      ? 'bg-amber-600 text-stone-950 font-bold shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Android APK / Install Button */}
            <button
              onClick={() => {
                soundManager.playCarriageBell();
                onOpenAndroidModal();
              }}
              title="Download & Install on Android"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-stone-950 font-mono font-black text-xs shadow-md shadow-emerald-950/50 border border-emerald-400/40 transition-all cursor-pointer hover:scale-105"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Android APK</span>
              <span className="text-[9px] px-1 py-0.2 rounded bg-emerald-950 text-emerald-300 font-bold border border-emerald-400/30">
                Install
              </span>
            </button>

            {/* Mute Button */}
            <button
              onClick={toggleMute}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className={`p-2 rounded-lg border transition-all ${
                isMuted
                  ? 'bg-stone-900 border-stone-800 text-stone-500 hover:text-stone-300'
                  : 'bg-amber-950/60 border-amber-600/50 text-amber-400 hover:bg-amber-900/50 shadow-sm'
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Mobile Tab Bar */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-1 border-t border-stone-800/80 no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  soundManager.playKeyStroke('a');
                }}
                className={`flex-shrink-0 flex items-center space-x-1 px-2.5 py-1.5 rounded-md text-xs font-medium ${
                  isActive
                    ? 'bg-amber-900/60 text-amber-300 border border-amber-600/40'
                    : 'text-stone-400 hover:bg-stone-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
