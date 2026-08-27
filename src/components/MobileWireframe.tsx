import React, { useState } from 'react';
import { 
  Smartphone, 
  Tablet, 
  RotateCw, 
  Keyboard as KeyboardIcon, 
  Hand, 
  Zap, 
  Flame, 
  Layers,
  ArrowRight,
  Shield,
  Wind,
  CheckCircle2,
  Download
} from 'lucide-react';
import { soundManager } from '../services/audioEngine';

interface MobileWireframeProps {
  onOpenAndroidModal?: () => void;
}

export const MobileWireframe: React.FC<MobileWireframeProps> = ({ onOpenAndroidModal }) => {
  const [deviceOrientation, setDeviceOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [activeLayout, setActiveLayout] = useState<'split' | 'docked' | 'bluetooth'>('split');
  const [showThumbHeatmap, setShowThumbHeatmap] = useState<boolean>(true);
  const [testedGesture, setTestedGesture] = useState<string | null>(null);

  const handleTestGesture = (name: string, soundType: 'dodge' | 'vent' | 'bell') => {
    setTestedGesture(name);
    if (soundType === 'dodge') soundManager.playShieldDeflect();
    if (soundType === 'vent') soundManager.playSteamHiss();
    if (soundType === 'bell') soundManager.playCarriageBell();

    setTimeout(() => {
      setTestedGesture(null);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header with Android APK Button */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/50 border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-2">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile Architecture & Ergonomic Specifications</span>
          </div>
          <h1 className="text-3xl font-extrabold text-stone-100">Mobile UI & Ergonomics Lab</h1>
          <p className="text-sm text-stone-400 mt-1 max-w-2xl">
            Engineered for high-intensity mobile competitive typing. Features dual-thumb split virtual keyboards, hardware Bluetooth keyboard auto-detection, gesture combat layer, and sub-4ms input polling.
          </p>
        </div>

        {onOpenAndroidModal && (
          <button
            onClick={() => {
              soundManager.playCarriageBell();
              onOpenAndroidModal();
            }}
            className="flex-shrink-0 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-stone-950 font-mono font-black text-xs flex items-center space-x-2 shadow-lg shadow-emerald-950/50 hover:scale-105 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download & Install Android APK</span>
          </button>
        )}
      </div>

      {/* Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-stone-950 border border-stone-800">
        
        {/* Orientation Toggle */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-stone-400">Orientation:</span>
          <button
            onClick={() => {
              setDeviceOrientation('landscape');
              soundManager.playKeyStroke('a');
            }}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
              deviceOrientation === 'landscape'
                ? 'bg-amber-600 text-stone-950'
                : 'bg-stone-900 text-stone-400 border border-stone-800'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5 rotate-90" />
            <span>Landscape (Recommended)</span>
          </button>
          <button
            onClick={() => {
              setDeviceOrientation('portrait');
              soundManager.playKeyStroke('b');
            }}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
              deviceOrientation === 'portrait'
                ? 'bg-amber-600 text-stone-950'
                : 'bg-stone-900 text-stone-400 border border-stone-800'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Portrait</span>
          </button>
        </div>

        {/* Layout Modes */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-stone-400">Keyboard Mode:</span>
          {(['split', 'docked', 'bluetooth'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setActiveLayout(mode);
                soundManager.playKeyStroke('c');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all cursor-pointer ${
                activeLayout === mode
                  ? 'bg-amber-900/80 text-amber-300 border border-amber-500/50'
                  : 'bg-stone-900 text-stone-400 border border-stone-800'
              }`}
            >
              {mode === 'split' && 'Ergonomic Split'}
              {mode === 'docked' && 'Compact Dock'}
              {mode === 'bluetooth' && 'Bluetooth / USB-C'}
            </button>
          ))}
        </div>

        {/* Heatmap Overlay Toggle */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowThumbHeatmap(!showThumbHeatmap)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
              showThumbHeatmap
                ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                : 'bg-stone-900 border-stone-800 text-stone-500'
            }`}
          >
            <Hand className="w-3.5 h-3.5" />
            <span>Thumb Reach Heatmap</span>
          </button>
        </div>

      </div>

      {/* Interactive Mobile Viewport Wireframe Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Device Simulator (7 cols) */}
        <div className="lg:col-span-7 flex justify-center">
          
          <div className={`relative rounded-3xl p-3 bg-stone-900 border-4 border-stone-700 shadow-2xl transition-all duration-300 ${
            deviceOrientation === 'landscape' ? 'w-full max-w-2xl aspect-[16/9]' : 'w-80 aspect-[9/16]'
          }`}>
            
            {/* Screen Notch / Bezel */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-3 rounded-full bg-stone-800 z-30" />

            {/* Inner Viewport Screen */}
            <div className="relative w-full h-full rounded-2xl bg-stone-950 overflow-hidden flex flex-col justify-between p-3 border border-stone-800">
              
              {/* TOP: Arena Combat Stage (45% Height) */}
              <div className={`relative rounded-xl border border-dashed border-amber-500/40 bg-gradient-to-b from-stone-900/80 to-stone-950 p-2.5 flex flex-col justify-between transition-all ${
                activeLayout === 'bluetooth' ? 'h-[75%]' : 'h-[45%]'
              }`}>
                <div className="flex items-center justify-between text-[10px] font-mono text-amber-400">
                  <span className="font-bold">UPPER COMBAT STAGE (45% VIEWPORT)</span>
                  <span>Active Typewriters & FX</span>
                </div>

                {/* Animated Dummy Typewriters fighting */}
                <div className="flex justify-between items-center px-4">
                  <div className="w-16 h-12 rounded-lg bg-amber-950/80 border border-amber-500/50 flex flex-col items-center justify-center text-[9px] font-mono text-amber-300">
                    <span>PLAYER</span>
                    <span className="text-[8px] text-emerald-400">100% HP</span>
                  </div>
                  <div className="text-xs font-mono font-bold text-amber-400 animate-pulse">
                    ⚡ 88 WPM ⚡
                  </div>
                  <div className="w-16 h-12 rounded-lg bg-rose-950/80 border border-rose-500/50 flex flex-col items-center justify-center text-[9px] font-mono text-rose-300">
                    <span>RIVAL</span>
                    <span className="text-[8px] text-rose-400">65% HP</span>
                  </div>
                </div>

                <div className="text-[9px] font-mono text-stone-500 text-center">
                  Damage floaters • Steam particles • Health bars • Projectile laser beams
                </div>
              </div>

              {/* MIDDLE: Word Queue Prompt HUD (20% Height) */}
              {activeLayout !== 'bluetooth' && (
                <div className="h-[18%] rounded-xl border border-dashed border-cyan-500/40 bg-stone-900/90 p-2 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-cyan-400 font-bold block">
                      MIDDLE HUD: TARGET WORD STREAM
                    </span>
                    <span className="font-mono font-extrabold text-sm text-stone-100 tracking-wider">
                      <span className="text-emerald-400">over</span>
                      <span className="text-amber-300 underline">c</span>
                      <span className="text-stone-500">lock!</span>
                    </span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-stone-950 text-amber-300 border border-stone-800">
                    Punctuation: ! Crit
                  </span>
                </div>
              )}

              {/* BOTTOM: Lower Virtual Control Bay (35% Height) */}
              <div className={`relative rounded-xl border border-dashed border-purple-500/40 bg-stone-900/95 p-2 flex flex-col justify-between transition-all ${
                activeLayout === 'bluetooth' ? 'h-[20%]' : 'h-[35%]'
              }`}>
                
                {/* Thumb Reachability Heatmap Overlay */}
                {showThumbHeatmap && activeLayout !== 'bluetooth' && (
                  <div className="absolute inset-0 pointer-events-none z-20 flex justify-between">
                    {/* Left Thumb Arc (Green Comfort Zone) */}
                    <div className="w-1/3 h-full bg-emerald-500/15 rounded-l-xl border-r border-emerald-500/40 flex items-center justify-center text-[9px] font-mono text-emerald-300 font-bold">
                      LEFT THUMB (99% REACH)
                    </div>
                    {/* Center Deadzone */}
                    <div className="w-1/3 h-full bg-red-500/10 flex items-center justify-center text-[8px] font-mono text-red-400">
                      CENTER (HOTKEYS ONLY)
                    </div>
                    {/* Right Thumb Arc (Green Comfort Zone) */}
                    <div className="w-1/3 h-full bg-emerald-500/15 rounded-r-xl border-l border-emerald-500/40 flex items-center justify-center text-[9px] font-mono text-emerald-300 font-bold">
                      RIGHT THUMB (99% REACH)
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center text-[9px] font-mono text-purple-400">
                  <span className="font-bold">LOWER CONTROL BAY (35% VIEWPORT)</span>
                  <span>{activeLayout.toUpperCase()} LAYOUT</span>
                </div>

                {activeLayout === 'bluetooth' ? (
                  <div className="flex items-center justify-center h-full text-xs font-mono text-emerald-400 space-x-2">
                    <KeyboardIcon className="w-4 h-4" />
                    <span>Hardware Bluetooth Keyboard Connected • 0% Screen Occlusion</span>
                  </div>
                ) : (
                  <div className="flex justify-between items-center px-1 text-[8px] font-mono text-stone-400">
                    <div className="w-2/5 flex flex-wrap gap-1">
                      {['Q', 'W', 'E', 'R', 'T', 'A', 'S', 'D', 'F', 'G'].map((k) => (
                        <span key={k} className="px-1.5 py-0.5 rounded bg-stone-950 border border-stone-800 text-stone-300">{k}</span>
                      ))}
                    </div>
                    <div className="w-1/5 text-center">
                      <span className="text-amber-400 font-bold block text-[9px]">[SPACE]</span>
                      <span className="text-[7px] text-stone-500">Gestures</span>
                    </div>
                    <div className="w-2/5 flex flex-wrap gap-1 justify-end">
                      {['Y', 'U', 'I', 'O', 'P', 'H', 'J', 'K', 'L', 'RET'].map((k) => (
                        <span key={k} className="px-1.5 py-0.5 rounded bg-stone-950 border border-stone-800 text-stone-300">{k}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

        {/* Right: Gesture Interaction Lab & Specifications (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Gesture Test Box */}
          <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
            <h3 className="text-base font-extrabold text-stone-100 flex items-center gap-2">
              <Wind className="w-4 h-4 text-cyan-400" />
              Tactile Gesture Mechanics Lab
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Mobile touch screens feature dedicated velocity swipes that allow players to execute combat commands without taking thumbs away from typing rows.
            </p>

            <div className="space-y-2">
              {/* Swipe Left / Right */}
              <div
                onClick={() => handleTestGesture('SWIPE HORIZONTAL: QUICK DODGE', 'dodge')}
                className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div>
                  <span className="text-xs font-bold text-stone-200 group-hover:text-cyan-300 block">
                    ↔ Swipe Left / Right: Quick Dodge
                  </span>
                  <span className="text-[10px] text-stone-400">Evades telegraphed heavy attacks</span>
                </div>
                <span className="text-[10px] font-mono text-cyan-400">Test Gesture ▶</span>
              </div>

              {/* Swipe Down */}
              <div
                onClick={() => handleTestGesture('SWIPE DOWN: VENT TYPEBAR JAM', 'vent')}
                className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 hover:border-amber-500/50 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div>
                  <span className="text-xs font-bold text-stone-200 group-hover:text-amber-300 block">
                    ↓ Swipe Down: Unjam / Vent Steam
                  </span>
                  <span className="text-[10px] text-stone-400">Clears lockup when consecutive typos occur</span>
                </div>
                <span className="text-[10px] font-mono text-amber-400">Test Gesture ▶</span>
              </div>

              {/* Swipe Up */}
              <div
                onClick={() => handleTestGesture('SWIPE UP: CARRIAGE RETURN STRIKE', 'bell')}
                className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 hover:border-emerald-500/50 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div>
                  <span className="text-xs font-bold text-stone-200 group-hover:text-emerald-300 block">
                    ↑ Swipe Up: Instant Carriage Bell
                  </span>
                  <span className="text-[10px] text-stone-400">Triggers line completion shockwave</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">Test Gesture ▶</span>
              </div>
            </div>

            {/* Live Gesture Feedback Display */}
            {testedGesture && (
              <div className="p-3 rounded-xl bg-cyan-950/70 border border-cyan-500 text-center font-mono font-bold text-xs text-cyan-300 animate-pulse">
                ⚡ EXECUTED: {testedGesture}
              </div>
            )}
          </div>

          {/* Architecture Checklist */}
          <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold text-stone-200 uppercase tracking-wider">
              Input Polling & Latency Engineering
            </h4>
            <ul className="space-y-2 text-stone-300">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>&lt;4ms Input Poll Loop via requestAnimationFrame</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Custom touch event listeners (Zero 300ms tap delay)</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Dynamic viewport resize on physical keyboard connect</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Haptic feedback pulse on critical punctuation strikes</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};
