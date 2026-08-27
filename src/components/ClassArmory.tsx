import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Zap, 
  Feather, 
  Cpu, 
  Flame, 
  ShieldCheck, 
  Sparkles, 
  Repeat, 
  Volume2, 
  Radio,
  Swords,
  Layers,
  ArrowRight
} from 'lucide-react';
import { TypewriterClass, TypewriterClassId } from '../types/gdd';
import { TYPEWRITER_CLASSES } from '../data/typewriterClasses';
import { soundManager } from '../services/audioEngine';

interface ClassArmoryProps {
  onSelectClassForCombat?: (classId: TypewriterClassId) => void;
}

export const ClassArmory: React.FC<ClassArmoryProps> = ({ onSelectClassForCombat }) => {
  const [selectedClassId, setSelectedClassId] = useState<TypewriterClassId>('neon_speedster');
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'sound_lab' | 'matchups'>('overview');
  const [castingAbility, setCastingAbility] = useState<string | null>(null);

  const currentClass = TYPEWRITER_CLASSES[selectedClassId];

  const handleTestUltimate = (abilityName: string) => {
    setCastingAbility(abilityName);
    soundManager.playUltimateCast();
    setTimeout(() => {
      soundManager.playCriticalImpact();
    }, 400);
    setTimeout(() => {
      setCastingAbility(null);
    }, 1500);
  };

  const handleTestPassive = (passiveName: string) => {
    setCastingAbility(passiveName);
    soundManager.playShieldDeflect();
    setTimeout(() => {
      setCastingAbility(null);
    }, 1000);
  };

  const playClassKeySound = () => {
    soundManager.playKeyStroke('!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/60 border border-amber-500/30">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Hero Typewriter Roster & Mechanical Engineering</span>
          </div>
          <h1 className="text-3xl font-extrabold text-stone-100">The Scriptorium Armory</h1>
          <p className="text-sm text-stone-400 mt-1">
            Choose, inspect, and customize sentient Typewriter combatants. Each possesses calibrated chassis geometry, unique combat passives, and devastating ultimate keystroke finishers.
          </p>
        </div>

        {onSelectClassForCombat && (
          <button
            onClick={() => onSelectClassForCombat(selectedClassId)}
            className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold text-sm shadow-lg shadow-amber-950 active:scale-95 transition-all cursor-pointer"
          >
            <Swords className="w-4 h-4 text-stone-950" />
            <span>Deploy {currentClass.name.split(' ')[0]} to Arena</span>
          </button>
        )}
      </div>

      {/* Class Selector Grid (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(TYPEWRITER_CLASSES).map((tw) => {
          const isSelected = selectedClassId === tw.id;
          return (
            <div
              key={tw.id}
              onClick={() => {
                setSelectedClassId(tw.id);
                soundManager.playKeyStroke('q');
              }}
              className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'bg-gradient-to-b from-stone-900 via-amber-950/40 to-stone-950 border-amber-500/60 shadow-xl shadow-amber-950/40 scale-102'
                  : 'bg-stone-900/60 hover:bg-stone-900 border-stone-800 text-stone-400 hover:border-stone-700'
              }`}
            >
              {/* Theme Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-stone-950 text-amber-400 border border-stone-800">
                  {tw.theme}
                </span>
                {isSelected && (
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                )}
              </div>

              <h3 className={`text-base font-extrabold ${isSelected ? 'text-stone-100' : 'text-stone-300'}`}>
                {tw.name}
              </h3>
              <p className="text-xs text-amber-400 font-mono mt-0.5">{tw.title}</p>
              
              <p className="text-xs text-stone-400 line-clamp-2 mt-2 leading-relaxed">
                {tw.lore}
              </p>

              {/* Quick Stat Tags */}
              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-stone-800/80 text-[11px] font-mono">
                <div>
                  <span className="text-stone-500 block">HP:</span>
                  <span className="font-bold text-stone-200">{tw.baseHp}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">Armor:</span>
                  <span className="font-bold text-amber-400">{tw.baseArmor}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Class Deep Dive Panel */}
      <div className="p-6 md:p-8 rounded-3xl border border-stone-800 bg-stone-900/90 shadow-2xl space-y-8">
        
        {/* Class Header with Stat Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-stone-800 pb-8">
          
          {/* Left Summary (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-amber-400">
              <span>{currentClass.theme.toUpperCase()} CHASSIS ARCHETYPE</span>
              <span>•</span>
              <span>PROJECTILE: {currentClass.projectileName}</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-black text-stone-100">
              {currentClass.name}
            </h2>
            <p className="text-sm text-amber-300/90 font-mono font-bold">
              {currentClass.title} • {currentClass.attackType}
            </p>

            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              {currentClass.lore}
            </p>

            {/* Special Punctuation Bonus Tag */}
            <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 flex items-center space-x-3">
              <span className="w-8 h-8 rounded-lg bg-amber-900/60 border border-amber-600/40 flex items-center justify-center font-mono font-black text-amber-300 text-lg">
                {currentClass.specialPunctuationBonus.symbol}
              </span>
              <div className="text-xs">
                <span className="font-bold text-stone-200 block">Punctuation Synergy</span>
                <span className="text-stone-400">{currentClass.specialPunctuationBonus.effect}</span>
              </div>
            </div>
          </div>

          {/* Right Stat Radar / Gauges (5 cols) */}
          <div className="lg:col-span-5 p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3 font-mono text-xs">
            <div className="text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">
              Chassis Performance Radar
            </div>

            {/* HP */}
            <div className="space-y-1">
              <div className="flex justify-between text-stone-400">
                <span>Durability (Base HP)</span>
                <span className="font-bold text-stone-200">{currentClass.baseHp} / 2500</span>
              </div>
              <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                  style={{ width: `${(currentClass.baseHp / 2500) * 100}%` }}
                />
              </div>
            </div>

            {/* Armor */}
            <div className="space-y-1">
              <div className="flex justify-between text-stone-400">
                <span>Armor Plating</span>
                <span className="font-bold text-amber-400">{currentClass.baseArmor} (Mitigation)</span>
              </div>
              <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-400"
                  style={{ width: `${(currentClass.baseArmor / 50) * 100}%` }}
                />
              </div>
            </div>

            {/* Critical Multiplier */}
            <div className="space-y-1">
              <div className="flex justify-between text-stone-400">
                <span>Critical Damage</span>
                <span className="font-bold text-cyan-400">{currentClass.critMultiplier}x</span>
              </div>
              <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-400"
                  style={{ width: `${(currentClass.critMultiplier / 2.5) * 100}%` }}
                />
              </div>
            </div>

            {/* Overdrive Charge Rate */}
            <div className="space-y-1">
              <div className="flex justify-between text-stone-400">
                <span>Overdrive Velocity</span>
                <span className="font-bold text-purple-400">{currentClass.overdriveChargeRate}x Rate</span>
              </div>
              <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-400"
                  style={{ width: `${(currentClass.overdriveChargeRate / 1.5) * 100}%` }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Abilities & Skill Demonstration Sandbox */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-stone-100 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Combat Abilities & Mechanics Simulator
            </h3>
            <span className="text-xs font-mono text-stone-500">Interactive Preview</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Passive Skill Card */}
            <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">Passive Skill</span>
                    <h4 className="text-sm font-bold text-stone-100">{currentClass.passive.name}</h4>
                  </div>
                </div>
                <button
                  onClick={() => handleTestPassive(currentClass.passive.name)}
                  className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-cyan-300 font-mono text-xs border border-stone-700 active:scale-95 cursor-pointer"
                >
                  Test Passive
                </button>
              </div>

              <p className="text-xs text-stone-300 leading-relaxed">
                {currentClass.passive.description}
              </p>

              <div className="p-2.5 rounded-lg bg-stone-900/80 border border-stone-800/80 text-[11px] font-mono text-stone-400">
                <strong>Details:</strong> {currentClass.passive.effectDetail}
              </div>
            </div>

            {/* Ultimate Skill Card */}
            <div className="p-5 rounded-2xl bg-stone-950 border border-amber-500/30 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-950 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">Ultimate Keystroke</span>
                    <h4 className="text-sm font-bold text-stone-100">{currentClass.ultimate.name}</h4>
                  </div>
                </div>
                <button
                  onClick={() => handleTestUltimate(currentClass.ultimate.name)}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 text-stone-950 font-bold font-mono text-xs shadow-md shadow-amber-950 active:scale-95 cursor-pointer"
                >
                  Cast Ultimate
                </button>
              </div>

              <p className="text-xs text-stone-300 leading-relaxed">
                {currentClass.ultimate.description}
              </p>

              <div className="p-2.5 rounded-lg bg-stone-900/80 border border-stone-800/80 text-[11px] font-mono text-stone-400">
                <strong>Details:</strong> {currentClass.ultimate.effectDetail}
              </div>
            </div>

          </div>

          {/* Cast Ability Visual Overlay */}
          {castingAbility && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/20 via-cyan-500/20 to-purple-500/20 border border-amber-500/50 text-center font-mono font-bold text-sm text-amber-200 animate-pulse">
              ⚡ SIMULATING ABILITY: {castingAbility.toUpperCase()} ⚡
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
