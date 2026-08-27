import React, { useState } from 'react';
import { 
  Sparkles, 
  Volume2, 
  Flame, 
  Lock, 
  Unlock, 
  Check, 
  Crown, 
  Radio, 
  Palette, 
  ShieldAlert, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { soundManager } from '../services/audioEngine';

export const ProgressionViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sound_lab' | 'battle_pass' | 'ink_ribbons' | 'chassis_skins'>('sound_lab');
  const [selectedSwitch, setSelectedSwitch] = useState<string>('vintage_iron');
  const [selectedRibbon, setSelectedRibbon] = useState<string>('magma');
  const [passLevel, setPassLevel] = useState<number>(24);

  const switchProfiles = [
    {
      id: 'vintage_iron',
      name: '1888 Cast Iron Typebar',
      type: 'mechanical',
      description: 'Heavy, resonant metallic impact with authentic carriage recoil vibrations.',
      sampleChar: 'W',
      color: '#d97706',
    },
    {
      id: 'cherry_blue',
      name: 'Cherry MX Clicky Blue',
      type: 'mechanical',
      description: 'Sharp, tactile 55g actuation snap favored by rhythm typists.',
      sampleChar: 'K',
      color: '#0284c7',
    },
    {
      id: 'lubed_thock',
      name: 'Gateron Oil King "Thock"',
      type: 'mechanical',
      description: 'Deep, muted wooden acoustic resonance with buttery smooth bottom-out.',
      sampleChar: 'T',
      color: '#10b981',
    },
    {
      id: 'cyber_plasma',
      name: 'Neo-Tokyo Quantum Laser Diode',
      type: 'cyber',
      description: 'Futuristic synthetic frequency blip with micro-reverb trail.',
      sampleChar: 'Z',
      color: '#06b6d4',
    },
    {
      id: 'clockwork_brass',
      name: 'Chrono-Clockwork Brass Chime',
      type: 'steampunk',
      description: 'Delicate horological gear ticks accompanied by harmonic music box bells.',
      sampleChar: '!',
      color: '#a855f7',
    },
  ];

  const inkRibbons = [
    {
      id: 'magma',
      name: 'Molten Magma Ribbon',
      rarity: 'Legendary',
      effect: 'Leaves glowing fiery ash embers and burning typebar stamps on hit.',
      gradient: 'from-orange-600 via-amber-500 to-red-600',
    },
    {
      id: 'bioluminescent',
      name: 'Cyan Phosphor Drip',
      rarity: 'Epic',
      effect: 'Liquid glowing cybernetic phosphor trailing across typed characters.',
      gradient: 'from-cyan-400 via-teal-500 to-blue-600',
    },
    {
      id: 'void_nebula',
      name: 'Void Cosmic Ink',
      rarity: 'Mythic',
      effect: 'Deep purple interstellar stardust with swirling miniature galaxies.',
      gradient: 'from-purple-600 via-fuchsia-500 to-pink-600',
    },
    {
      id: 'gilded_leaf',
      name: 'Royal Scriptorium Gold',
      rarity: 'Exotic',
      effect: '24-Karat gold leaf foil imprint shimmering under arena lighting.',
      gradient: 'from-amber-300 via-yellow-400 to-amber-600',
    },
  ];

  const battlePassTiers = [
    { tier: 1, free: '500 Ink Scraps', premium: 'Ironclad Steam Vent Skin', unlocked: true },
    { tier: 5, free: 'Bronze Calligrapher Title', premium: 'Cherry MX Blue Sound Pack', unlocked: true },
    { tier: 10, free: 'Keycap Badge: "Speed Demon"', premium: 'Cyan Phosphor Ink Shader', unlocked: true },
    { tier: 20, free: '1000 Ink Scraps', premium: 'Vintage Cast Iron Sound Pack', unlocked: true },
    { tier: 25, free: 'Platen Border: Brass Filigree', premium: 'Cyber-Clicker "Carbon Stealth" Skin', unlocked: false },
    { tier: 50, free: 'Carriage Ding: Victorian Grandfather Bell', premium: 'Mythic Void Nebula Ink Shader', unlocked: false },
    { tier: 75, free: 'Title: "Master of Punctuation"', premium: 'Gateron Oil King Lubed Sound Pack', unlocked: false },
    { tier: 100, free: 'Exotic Golden Keycap Crown', premium: 'Mythic Sentient Chassis: "Chrono-Imperator"', unlocked: false },
  ];

  const testSwitchSound = (switchObj: typeof switchProfiles[0]) => {
    setSelectedSwitch(switchObj.id);
    soundManager.setSoundTheme(switchObj.type as 'mechanical' | 'cyber' | 'steampunk' | 'arcane');
    soundManager.playKeyStroke(switchObj.sampleChar);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/60 border border-amber-500/30">
        <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Fair Non-P2W Progression & Audio Engineering</span>
        </div>
        <h1 className="text-3xl font-extrabold text-stone-100">The Sound Lab & Scriptorium Vault</h1>
        <p className="text-sm text-stone-400 mt-1">
          Customize typing acoustics, collect authentic mechanical switch sound libraries, apply ink ribbon particle shaders, and progress through 100 tiers of seasonal rewards.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-stone-800 pb-3">
        {[
          { id: 'sound_lab', label: 'Mechanical Switch Sound Lab', icon: <Volume2 className="w-4 h-4" /> },
          { id: 'battle_pass', label: 'Scriptorium Battle Pass (100 Tiers)', icon: <Crown className="w-4 h-4 text-amber-400" /> },
          { id: 'ink_ribbons', label: 'Ink Ribbon VFX Shaders', icon: <Palette className="w-4 h-4 text-cyan-400" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as 'sound_lab' | 'battle_pass' | 'ink_ribbons' | 'chassis_skins');
              soundManager.playKeyStroke('tab');
            }}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-amber-900/80 text-amber-300 border border-amber-500/50 shadow-md shadow-amber-950/50'
                : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: ACOUSTIC SWITCH SOUND LAB */}
      {activeTab === 'sound_lab' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl border border-stone-800 bg-stone-900/90 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-xl font-black text-stone-100 flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-amber-400" />
                  Tactile Audio Engineering & Switch Audition
                </h3>
                <p className="text-xs text-stone-400 font-mono mt-0.5">
                  Click any switch card to test procedural audio synthesis in real-time.
                </p>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-lg bg-stone-950 text-emerald-400 border border-stone-800">
                100% Web Audio API Synthesis (0ms Latency)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {switchProfiles.map((sw) => {
                const isSelected = selectedSwitch === sw.id;
                return (
                  <div
                    key={sw.id}
                    onClick={() => testSwitchSound(sw)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer relative ${
                      isSelected
                        ? 'bg-gradient-to-b from-stone-900 via-amber-950/40 to-stone-950 border-amber-500/70 shadow-lg scale-102'
                        : 'bg-stone-950/70 hover:bg-stone-900 border-stone-800 text-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-stone-900 text-amber-400 border border-stone-800">
                        {sw.type}
                      </span>
                      <span className="text-xs font-mono text-stone-500">Play ▶</span>
                    </div>

                    <h4 className="text-sm font-extrabold text-stone-100">{sw.name}</h4>
                    <p className="text-xs text-stone-400 mt-2 leading-relaxed">{sw.description}</p>

                    <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs font-mono">
                      <span className="text-stone-500">Actuation: <strong>55g Tactile</strong></span>
                      <span className="text-amber-400 font-bold">Audition [CLICK]</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SCRIPTORIUM BATTLE PASS */}
      {activeTab === 'battle_pass' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl border border-stone-800 bg-stone-900/90 shadow-2xl space-y-6">
            
            {/* Level Progress Bar Banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/80 via-stone-900 to-purple-950/80 border border-amber-500/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                  Season 1: Dawn of the Cyber-Platen
                </span>
                <h3 className="text-2xl font-black text-stone-100">
                  Scriptorium Pass Level: <span className="text-amber-300">{passLevel}</span> / 100
                </h3>
              </div>

              {/* Interactive Level Adjuster */}
              <div className="flex items-center space-x-3 text-xs font-mono">
                <span className="text-stone-400">Simulate Tier:</span>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={passLevel}
                  onChange={(e) => {
                    setPassLevel(Number(e.target.value));
                    soundManager.playKeyStroke('1');
                  }}
                  className="w-36 accent-amber-500 cursor-pointer"
                />
                <span className="font-bold text-amber-400 text-sm">Tier {passLevel}</span>
              </div>
            </div>

            {/* Battle Pass Tiers Table */}
            <div className="space-y-2">
              <div className="grid grid-cols-12 text-[11px] font-mono uppercase tracking-wider text-stone-500 px-4 py-2 border-b border-stone-800">
                <div className="col-span-2">Tier Level</div>
                <div className="col-span-5">Free Track Reward</div>
                <div className="col-span-5 text-amber-400">Premium Pass Reward</div>
              </div>

              {battlePassTiers.map((item) => {
                const isReached = passLevel >= item.tier;
                return (
                  <div
                    key={item.tier}
                    className={`grid grid-cols-12 items-center p-3.5 rounded-xl border text-xs font-mono transition-all ${
                      isReached
                        ? 'bg-stone-950 border-amber-500/40 text-stone-200'
                        : 'bg-stone-950/40 border-stone-800 text-stone-500 opacity-60'
                    }`}
                  >
                    <div className="col-span-2 flex items-center space-x-2 font-bold">
                      {isReached ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-stone-600" />
                      )}
                      <span>Tier {item.tier}</span>
                    </div>

                    <div className="col-span-5 text-stone-300">
                      {item.free}
                    </div>

                    <div className="col-span-5 font-bold text-amber-300 flex items-center space-x-1.5">
                      <Crown className="w-3.5 h-3.5 text-amber-400" />
                      <span>{item.premium}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: INK RIBBON SHADERS */}
      {activeTab === 'ink_ribbons' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl border border-stone-800 bg-stone-900/90 shadow-2xl space-y-6">
            <div>
              <h3 className="text-xl font-black text-stone-100 flex items-center gap-2">
                <Palette className="w-5 h-5 text-cyan-400" />
                Ink Ribbon Particle Shaders & Typographic VFX
              </h3>
              <p className="text-xs text-stone-400 font-mono mt-0.5">
                Cosmetic ribbon formulations that infuse typed letters with reactive particle trails and glowing neon ink.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {inkRibbons.map((ribbon) => (
                <div
                  key={ribbon.id}
                  onClick={() => {
                    setSelectedRibbon(ribbon.id);
                    soundManager.playKeyStroke('!');
                  }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                    selectedRibbon === ribbon.id
                      ? 'bg-stone-950 border-cyan-500/70 shadow-xl scale-102'
                      : 'bg-stone-950/70 hover:bg-stone-900 border-stone-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-stone-900 text-amber-400 font-bold border border-stone-800">
                      {ribbon.rarity}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500">Preview</span>
                  </div>

                  <h4 className="text-base font-bold text-stone-100">{ribbon.name}</h4>
                  <p className="text-xs text-stone-400 leading-relaxed">{ribbon.effect}</p>

                  {/* Visual Shader Gradient Preview */}
                  <div className={`h-8 w-full rounded-xl bg-gradient-to-r ${ribbon.gradient} shadow-md flex items-center justify-center text-xs font-mono font-black text-stone-950 tracking-widest`}>
                    TYPED TEXT PARTICLES
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
