import React from 'react';
import { TypewriterClass } from '../../types/gdd';
import { Shield, Flame, AlertTriangle, Zap } from 'lucide-react';

interface TypewriterChassisProps {
  classData: TypewriterClass;
  currentHp: number;
  maxHp: number;
  shieldHp: number;
  overdriveCharge: number;
  isJam: boolean;
  isPlayer: boolean;
  activeKeyChar?: string;
  isAttacking?: boolean;
  lastDamageTaken?: number | null;
  name: string;
}

export const TypewriterChassis: React.FC<TypewriterChassisProps> = ({
  classData,
  currentHp,
  maxHp,
  shieldHp,
  overdriveCharge,
  isJam,
  isPlayer,
  activeKeyChar,
  isAttacking,
  lastDamageTaken,
  name,
}) => {
  const hpPercent = Math.max(0, Math.min(100, (currentHp / maxHp) * 100));
  const isLowHp = hpPercent < 25;
  const isOverdriveReady = overdriveCharge >= 100;

  return (
    <div className={`relative flex flex-col items-center p-4 rounded-2xl border transition-all duration-300 ${
      isPlayer 
        ? 'bg-gradient-to-b from-stone-900/90 to-stone-950/95 border-amber-500/40 shadow-xl shadow-amber-950/30'
        : 'bg-gradient-to-b from-stone-900/90 to-stone-950/95 border-rose-500/40 shadow-xl shadow-rose-950/30'
    }`}>
      
      {/* Damage Floater Flash */}
      {lastDamageTaken !== null && lastDamageTaken !== undefined && lastDamageTaken > 0 && (
        <div className="absolute -top-6 animate-bounce text-red-400 font-extrabold text-sm sm:text-base font-mono z-30 drop-shadow-md">
          -{Math.round(lastDamageTaken)} DMG!
        </div>
      )}

      {/* Header / Name Tag */}
      <div className="w-full flex items-center justify-between mb-2">
        <div className="flex items-center space-x-1.5">
          <span className={`w-2 h-2 rounded-full ${isPlayer ? 'bg-amber-400 animate-ping' : 'bg-red-400'}`} />
          <span className="font-bold text-xs sm:text-sm text-stone-200 tracking-wide">
            {name}
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-950 border border-stone-800 text-stone-400">
          {classData.title.split(' ')[1] || classData.title}
        </span>
      </div>

      {/* Health & Shield Bar */}
      <div className="w-full space-y-1 mb-3">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-stone-400 flex items-center gap-1">
            HP: <strong className={isLowHp ? 'text-rose-400 animate-pulse' : 'text-stone-200'}>{Math.round(currentHp)}</strong> / {maxHp}
          </span>
          {shieldHp > 0 && (
            <span className="text-cyan-400 font-bold flex items-center gap-0.5">
              <Shield className="w-3 h-3 inline" /> +{Math.round(shieldHp)}
            </span>
          )}
        </div>
        
        {/* Dual Layer HP & Shield Bar */}
        <div className="h-2.5 w-full bg-stone-950 rounded-full overflow-hidden p-0.5 border border-stone-800 relative">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isLowHp
                ? 'bg-gradient-to-r from-rose-600 to-red-500'
                : isPlayer
                ? 'bg-gradient-to-r from-amber-500 to-amber-400'
                : 'bg-gradient-to-r from-rose-600 to-orange-500'
            }`}
            style={{ width: `${hpPercent}%` }}
          />
          {shieldHp > 0 && (
            <div
              className="absolute top-0 left-0 h-full bg-cyan-400/60 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (shieldHp / maxHp) * 100)}%` }}
            />
          )}
        </div>

        {/* Overdrive Meter */}
        <div className="flex items-center justify-between text-[10px] font-mono pt-0.5">
          <span className="text-stone-500 flex items-center gap-1">
            <Zap className={`w-3 h-3 ${isOverdriveReady ? 'text-amber-400 animate-bounce' : 'text-stone-500'}`} />
            Overdrive:
          </span>
          <span className={`font-bold ${isOverdriveReady ? 'text-amber-300 animate-pulse' : 'text-stone-400'}`}>
            {Math.round(overdriveCharge)}% {isOverdriveReady && 'READY!'}
          </span>
        </div>
        <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden border border-stone-800/80">
          <div
            className={`h-full transition-all duration-200 ${
              isOverdriveReady
                ? 'bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-300 animate-pulse'
                : 'bg-gradient-to-r from-stone-600 to-cyan-500'
            }`}
            style={{ width: `${Math.min(100, overdriveCharge)}%` }}
          />
        </div>
      </div>

      {/* Visual Sentient Typewriter Chassis SVG Animation */}
      <div className={`relative w-44 sm:w-52 h-32 flex items-center justify-center transition-transform duration-150 ${
        isAttacking ? 'scale-105 -translate-y-1' : ''
      }`}>
        
        {/* Steam Puffs & Exhaust */}
        <div className="absolute -top-3 left-6 flex space-x-1">
          <div className={`w-2 h-2 rounded-full bg-stone-400/40 animate-ping duration-1000 ${isAttacking ? 'opacity-100' : 'opacity-30'}`} />
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400/30 animate-pulse" />
        </div>

        {/* SVG Graphic Chassis */}
        <svg viewBox="0 0 200 120" className="w-full h-full drop-shadow-xl select-none">
          {/* Main Cast Iron Chassis Frame */}
          <rect x="20" y="35" width="160" height="75" rx="10" fill="#1c1917" stroke="#44403c" strokeWidth="3" />
          
          {/* Platen Roller (Cylindrical Black Rubber) */}
          <rect x="35" y="15" width="130" height="22" rx="6" fill="#0c0a09" stroke="#78716c" strokeWidth="2" />
          
          {/* Paper / Parchment Sheet Loaded */}
          <rect x="48" y="5" width="104" height="25" rx="2" fill="#fef3c7" opacity="0.9" />
          
          {/* Holographic Text Glyphs on Parchment */}
          <line x1="55" y1="12" x2="145" y2="12" stroke="#d97706" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="55" y1="18" x2="120" y2="18" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 2" />

          {/* Steampunk Brass Escapement Wheels / Gears */}
          <circle cx="32" cy="70" r="10" fill="#78350f" stroke="#d97706" strokeWidth="2" />
          <line x1="26" y1="70" x2="38" y2="70" stroke="#f59e0b" strokeWidth="2" />
          <line x1="32" y1="64" x2="32" y2="76" stroke="#f59e0b" strokeWidth="2" />

          <circle cx="168" cy="70" r="10" fill="#78350f" stroke="#d97706" strokeWidth="2" />
          <line x1="162" y1="70" x2="174" y2="70" stroke="#f59e0b" strokeWidth="2" />
          <line x1="168" y1="64" x2="168" y2="76" stroke="#f59e0b" strokeWidth="2" />

          {/* Typebar Basket (Arc of Typebars) */}
          <path d="M 50 65 Q 100 85 150 65" fill="none" stroke="#57534e" strokeWidth="3" />
          
          {/* Animated Active Key Typebar striking platen */}
          {activeKeyChar && (
            <line
              x1="100"
              y1="85"
              x2="100"
              y2="36"
              stroke={classData.colorScheme.accent}
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-pulse"
            />
          )}

          {/* Sentient Ocular Visor / Ocular Cathode Eye */}
          <rect x="75" y="44" width="50" height="14" rx="4" fill="#000000" stroke="#d97706" strokeWidth="1.5" />
          <circle
            cx={isAttacking ? 105 : 100}
            cy="51"
            r="4"
            fill={isLowHp ? '#ef4444' : isOverdriveReady ? '#22d3ee' : classData.colorScheme.accent}
            className={isAttacking ? 'animate-ping' : ''}
          />

          {/* Virtual Keyboard Keycaps Matrix on Chassis */}
          <g transform="translate(48, 76)">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={i}
                x={i * 15}
                y="0"
                width="11"
                height="8"
                rx="2"
                fill={activeKeyChar ? classData.colorScheme.primary : '#292524'}
                stroke="#57534e"
                strokeWidth="1"
              />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={i}
                x={i * 15 + 7}
                y="11"
                width="11"
                height="8"
                rx="2"
                fill="#292524"
                stroke="#57534e"
                strokeWidth="1"
              />
            ))}
            <rect x="25" y="22" width="55" height="6" rx="2" fill="#44403c" stroke="#78716c" strokeWidth="1" />
          </g>

          {/* Steam Vent Pipes on Left/Right */}
          <rect x="10" y="45" width="8" height="25" rx="3" fill="#44403c" stroke="#d97706" strokeWidth="1" />
          <rect x="182" y="45" width="8" height="25" rx="3" fill="#44403c" stroke="#d97706" strokeWidth="1" />
        </svg>

        {/* Jam Alert Stamp */}
        {isJam && (
          <div className="absolute inset-0 flex items-center justify-center bg-stone-950/80 backdrop-blur-xs rounded-xl border border-red-500">
            <div className="flex flex-col items-center text-red-400 animate-pulse">
              <AlertTriangle className="w-6 h-6 mb-1" />
              <span className="font-mono font-black text-xs uppercase tracking-wider">TYPEBAR JAMMED!</span>
              <span className="text-[10px] text-stone-300">Swipe Down to Vent</span>
            </div>
          </div>
        )}
      </div>

      {/* Active Key Display Badge */}
      <div className="mt-2 text-xs font-mono text-stone-400 flex items-center space-x-2">
        <span className="text-[10px] uppercase text-stone-500">Armor: {classData.baseArmor}</span>
        <span className="text-stone-700">•</span>
        <span className="text-[10px] uppercase text-stone-500">Crit: {classData.critMultiplier}x</span>
      </div>

    </div>
  );
};
