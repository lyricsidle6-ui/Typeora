import React, { useState } from 'react';
import { 
  Calculator, 
  Flame, 
  Zap, 
  TrendingUp, 
  ShieldAlert, 
  Sparkles,
  Layers,
  Gauge
} from 'lucide-react';
import { soundManager } from '../services/audioEngine';
import { TYPEWRITER_CLASSES } from '../data/typewriterClasses';

export const BalanceCalculator: React.FC = () => {
  const [wpm, setWpm] = useState<number>(85);
  const [accuracy, setAccuracy] = useState<number>(98);
  const [streak, setStreak] = useState<number>(12);
  const [baseWordPower, setBaseWordPower] = useState<number>(75);
  const [hasCritPunctuation, setHasCritPunctuation] = useState<boolean>(false);
  const [hasArmorPierce, setHasArmorPierce] = useState<boolean>(false);
  const [selectedClassKey, setSelectedClassKey] = useState<string>('neon_speedster');

  const selectedClass = TYPEWRITER_CLASSES[selectedClassKey] || TYPEWRITER_CLASSES.neon_speedster;

  // Streak Multiplier Math
  let streakMod = 1.0;
  if (streak >= 30) streakMod = 2.0;
  else if (streak >= 20) streakMod = 1.6;
  else if (streak >= 10) streakMod = 1.35;
  else if (streak >= 5) streakMod = 1.15;

  // WPM Velocity scaling
  const wpmMod = 1 + wpm / 100;

  // Accuracy penalty exponential curve
  const accMod = Math.pow(accuracy / 100, 1.5);

  // Critical multiplier
  const critMod = hasCritPunctuation ? selectedClass.critMultiplier : 1.0;

  // Base damage calculation
  const singleHitDamage = Math.round(baseWordPower * wpmMod * accMod * streakMod * critMod);

  // DPS Calculation (Words per second * single word damage)
  // Assuming average word length = 5 characters
  const wordsPerSecond = wpm / 60;
  const theoreticalDps = Math.round(singleHitDamage * wordsPerSecond);

  // Time To Kill (TTK) against a standard 2000 HP Typewriter chassis with 20 Armor
  const effectiveEnemyHp = 2000;
  const ttkSeconds = theoreticalDps > 0 ? (effectiveEnemyHp / theoreticalDps).toFixed(1) : '∞';

  // Preset Archetypes
  const applyPreset = (presetWpm: number, presetAcc: number, presetStreak: number) => {
    setWpm(presetWpm);
    setAccuracy(presetAcc);
    setStreak(presetStreak);
    soundManager.playKeyStroke('1');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/60 border border-amber-500/30">
        <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-2">
          <Calculator className="w-3.5 h-3.5" />
          <span>Combat Balance & Mathematical DPS Simulator</span>
        </div>
        <h1 className="text-3xl font-extrabold text-stone-100">Combat DPS & Damage Sandbox</h1>
        <p className="text-sm text-stone-400 mt-1">
          Simulate damage velocity curves, accuracy falloff penalties, and streak multiplier scaling. Test balance thresholds for competitive esports balancing.
        </p>
      </div>

      {/* Preset Skill Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-stone-400 font-bold">Skill Presets:</span>
        <button
          onClick={() => applyPreset(40, 92, 3)}
          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 text-xs font-mono cursor-pointer"
        >
          Bronze Typist (40 WPM / 92% Acc)
        </button>
        <button
          onClick={() => applyPreset(80, 97, 12)}
          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 border border-stone-800 text-xs font-mono cursor-pointer"
        >
          Gold Mechanist (80 WPM / 97% Acc)
        </button>
        <button
          onClick={() => applyPreset(125, 99, 25)}
          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-cyan-300 border border-stone-800 text-xs font-mono cursor-pointer"
        >
          Diamond Scriptor (125 WPM / 99% Acc)
        </button>
        <button
          onClick={() => applyPreset(165, 100, 35)}
          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-purple-300 border border-stone-800 text-xs font-mono cursor-pointer"
        >
          Grandmaster Overdrive (165 WPM / 100% Acc)
        </button>
      </div>

      {/* Interactive Controls & Live Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Inputs (6 cols) */}
        <div className="lg:col-span-6 p-6 rounded-3xl border border-stone-800 bg-stone-900/90 shadow-xl space-y-6">
          <h3 className="text-lg font-extrabold text-stone-100 flex items-center gap-2">
            <Gauge className="w-5 h-5 text-amber-400" />
            Live Input Variables
          </h3>

          {/* Class Select */}
          <div className="space-y-1">
            <label className="text-xs font-mono text-stone-400 block">Tested Typewriter Class</label>
            <select
              value={selectedClassKey}
              onChange={(e) => setSelectedClassKey(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs font-mono text-amber-300 font-bold focus:outline-none"
            >
              {Object.values(TYPEWRITER_CLASSES).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} (Crit: {c.critMultiplier}x, Armor: {c.baseArmor})
                </option>
              ))}
            </select>
          </div>

          {/* WPM Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-stone-300">Typing Velocity (WPM)</span>
              <span className="font-bold text-amber-400 text-sm">{wpm} WPM ({(wpmMod).toFixed(2)}x Velocity Mod)</span>
            </div>
            <input
              type="range"
              min="20"
              max="180"
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Accuracy Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-stone-300">Accuracy % (Exponential Falloff)</span>
              <span className="font-bold text-cyan-400 text-sm">{accuracy}% ({(accMod).toFixed(2)}x Acc Mod)</span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={accuracy}
              onChange={(e) => setAccuracy(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Streak Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-stone-300">Combo Streak Count</span>
              <span className="font-bold text-purple-400 text-sm">{streak} Words ({streakMod}x Streak Mod)</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={streak}
              onChange={(e) => setStreak(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>

          {/* Base Word Power Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-stone-300">Base Word Power ($B_w$)</span>
              <span className="font-bold text-stone-200 text-sm">{baseWordPower} DMG</span>
            </div>
            <input
              type="range"
              min="30"
              max="150"
              value={baseWordPower}
              onChange={(e) => setBaseWordPower(Number(e.target.value))}
              className="w-full accent-stone-400 cursor-pointer"
            />
          </div>

          {/* Punctuation Modifiers */}
          <div className="pt-2 border-t border-stone-800 flex items-center space-x-4 text-xs font-mono">
            <label className="flex items-center space-x-2 cursor-pointer text-stone-300">
              <input
                type="checkbox"
                checked={hasCritPunctuation}
                onChange={(e) => setHasCritPunctuation(e.target.checked)}
                className="rounded accent-amber-500"
              />
              <span>Includes '!' Critical Strike</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer text-stone-300">
              <input
                type="checkbox"
                checked={hasArmorPierce}
                onChange={(e) => setHasArmorPierce(e.target.checked)}
                className="rounded accent-amber-500"
              />
              <span>Includes '#' Armor Shred</span>
            </label>
          </div>
        </div>

        {/* Right Output & DPS Telemetry (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="p-6 rounded-3xl border border-amber-500/40 bg-gradient-to-br from-amber-950/40 via-stone-900 to-stone-950 shadow-2xl space-y-6">
            <h3 className="text-lg font-extrabold text-stone-100 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              Calculated Damage Telemetry
            </h3>

            {/* Big Stat Hero Blocks */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-1">
                <span className="text-xs font-mono uppercase text-stone-500 block">Single Word Damage</span>
                <span className="text-3xl sm:text-4xl font-black text-amber-400 font-mono">
                  {singleHitDamage} <span className="text-xs text-stone-400 font-normal">DMG</span>
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-1">
                <span className="text-xs font-mono uppercase text-stone-500 block">Theoretical DPS</span>
                <span className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono">
                  {theoreticalDps} <span className="text-xs text-stone-400 font-normal">DMG/SEC</span>
                </span>
              </div>
            </div>

            {/* Time to Kill (TTK) */}
            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase text-stone-400 block font-bold">
                  Time-to-Kill (TTK) vs 2,000 HP Target
                </span>
                <span className="text-xs text-stone-500 font-mono">Standard 1v1 Duel Chassis</span>
              </div>
              <span className="text-2xl font-black font-mono text-emerald-400">
                {ttkSeconds} <span className="text-sm font-normal">Seconds</span>
              </span>
            </div>

            {/* Mathematical Breakdown Breakdown */}
            <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2 font-mono text-xs text-stone-400">
              <div className="text-[11px] text-amber-400 font-bold uppercase">Formula Breakdown:</div>
              <div className="flex justify-between">
                <span>Base Power ($B_w$):</span>
                <span className="text-stone-200">{baseWordPower}</span>
              </div>
              <div className="flex justify-between">
                <span>Velocity Multiplier ($1 + WPM/100$):</span>
                <span className="text-amber-300">{(wpmMod).toFixed(2)}x</span>
              </div>
              <div className="flex justify-between">
                <span>Accuracy Penalty ($Acc^{1.5}$):</span>
                <span className="text-cyan-300">{(accMod).toFixed(2)}x</span>
              </div>
              <div className="flex justify-between">
                <span>Streak Multiplier ($M_s$):</span>
                <span className="text-purple-300">{(streakMod).toFixed(2)}x</span>
              </div>
              <div className="flex justify-between">
                <span>Crit Multiplier ($M_c$):</span>
                <span className="text-emerald-300">{(critMod).toFixed(2)}x</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
