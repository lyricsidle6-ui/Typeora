import React, { useState } from 'react';
import { 
  Delete, 
  CornerDownLeft, 
  Zap, 
  Shield, 
  ArrowLeftRight, 
  Wind, 
  Sparkles,
  Keyboard as KeyboardIcon,
  Smartphone
} from 'lucide-react';
import { soundManager } from '../../services/audioEngine';

interface VirtualKeyboardProps {
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onEnter: () => void;
  onTriggerUltimate: () => void;
  onDodge: () => void;
  onVentJam: () => void;
  isOverdriveReady: boolean;
  isJam: boolean;
  keyboardLayout: 'standard' | 'split' | 'bluetooth';
  setKeyboardLayout: (layout: 'standard' | 'split' | 'bluetooth') => void;
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  onKeyPress,
  onBackspace,
  onEnter,
  onTriggerUltimate,
  onDodge,
  onVentJam,
  isOverdriveReady,
  isJam,
  keyboardLayout,
  setKeyboardLayout,
}) => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const row1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
  const row2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
  const row3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
  const punctuationKeys = ['!', '@', '#', '$', '&', '?'];

  // Split thumb layout left/right groups
  const splitLeft = [
    ['q', 'w', 'e', 'r', 't'],
    ['a', 's', 'd', 'f', 'g'],
    ['z', 'x', 'c', 'v']
  ];
  const splitRight = [
    ['y', 'u', 'i', 'o', 'p'],
    ['h', 'j', 'k', 'l'],
    ['b', 'n', 'm']
  ];

  const handleKeyClick = (char: string) => {
    setActiveKey(char);
    soundManager.playKeyStroke(char);
    onKeyPress(char);
    setTimeout(() => setActiveKey(null), 120);
  };

  const handleBackspaceClick = () => {
    soundManager.playKeyStroke('backspace');
    onBackspace();
  };

  const handleEnterClick = () => {
    soundManager.playCarriageBell();
    onEnter();
  };

  if (keyboardLayout === 'bluetooth') {
    return (
      <div className="w-full bg-stone-900/90 border border-amber-500/30 rounded-xl p-3 flex items-center justify-between text-xs text-stone-300">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-mono text-emerald-300 font-bold">Bluetooth / Physical Keyboard Active</span>
          <span className="text-stone-400 hidden sm:inline">• Virtual keys hidden for expanded combat viewport</span>
        </div>
        <button
          onClick={() => setKeyboardLayout('standard')}
          className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 font-mono text-[11px] border border-stone-700 cursor-pointer"
        >
          Switch to Virtual Touch
        </button>
      </div>
    );
  }

  return (
    <div className="w-full bg-stone-950/95 border border-stone-800 rounded-2xl p-2.5 sm:p-4 shadow-2xl space-y-2 select-none">
      
      {/* Top Quick Actions Bar (Tactile Punctuation, Gestures, Ultimate) */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 no-scrollbar">
        
        {/* Punctuation Spell Keys */}
        <div className="flex items-center space-x-1">
          {punctuationKeys.map((punc) => (
            <button
              key={punc}
              onClick={() => handleKeyClick(punc)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-stone-900 border border-amber-500/40 text-amber-300 font-mono font-bold text-sm sm:text-base hover:bg-amber-950 hover:border-amber-400 active:scale-90 transition-all shadow-sm cursor-pointer"
            >
              {punc}
            </button>
          ))}
        </div>

        {/* Gesture / Hotkey Actions */}
        <div className="flex items-center space-x-1.5 font-mono text-xs">
          {/* Quick Dodge */}
          <button
            onClick={() => {
              soundManager.playShieldDeflect();
              onDodge();
            }}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-700 text-stone-300 hover:text-white hover:border-cyan-500 active:scale-95 text-[11px] cursor-pointer"
            title="Swipe Left/Right to Dodge"
          >
            <Wind className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Dodge</span>
          </button>

          {/* Vent Jam Button */}
          <button
            onClick={() => {
              soundManager.playSteamHiss();
              onVentJam();
            }}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border text-[11px] active:scale-95 cursor-pointer ${
              isJam 
                ? 'bg-red-600 border-red-400 text-white animate-bounce'
                : 'bg-stone-900 border-stone-700 text-stone-300 hover:border-amber-500'
            }`}
            title="Swipe Down to Vent Jam"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-amber-400" />
            <span>Vent Jam</span>
          </button>

          {/* Ultimate Trigger Button */}
          <button
            onClick={onTriggerUltimate}
            disabled={!isOverdriveReady}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
              isOverdriveReady
                ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-cyan-400 text-stone-950 shadow-lg shadow-amber-500/30 animate-pulse active:scale-95'
                : 'bg-stone-900 text-stone-600 border border-stone-800 cursor-not-allowed opacity-50'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>ULTIMATE</span>
          </button>

          {/* Layout Toggle */}
          <button
            onClick={() => setKeyboardLayout(keyboardLayout === 'standard' ? 'split' : 'standard')}
            className="p-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200 cursor-pointer"
            title="Toggle Split / Docked Layout"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Keyboard Body: Standard Layout */}
      {keyboardLayout === 'standard' && (
        <div className="space-y-1.5 pt-1">
          {/* Row 1 */}
          <div className="flex justify-center space-x-1">
            {row1.map((k) => (
              <button
                key={k}
                onClick={() => handleKeyClick(k)}
                className={`w-[9%] max-w-[42px] h-10 sm:h-12 rounded-lg font-mono font-bold text-sm sm:text-base border transition-all duration-75 active:scale-90 cursor-pointer ${
                  activeKey === k
                    ? 'bg-amber-500 text-stone-950 border-amber-300 shadow-md scale-95'
                    : 'bg-stone-900/90 text-stone-200 border-stone-800 hover:border-amber-500/50 hover:bg-stone-800'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex justify-center space-x-1">
            {row2.map((k) => (
              <button
                key={k}
                onClick={() => handleKeyClick(k)}
                className={`w-[9.5%] max-w-[44px] h-10 sm:h-12 rounded-lg font-mono font-bold text-sm sm:text-base border transition-all duration-75 active:scale-90 cursor-pointer ${
                  activeKey === k
                    ? 'bg-amber-500 text-stone-950 border-amber-300 shadow-md scale-95'
                    : 'bg-stone-900/90 text-stone-200 border-stone-800 hover:border-amber-500/50 hover:bg-stone-800'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {/* Row 3 */}
          <div className="flex justify-center space-x-1">
            <button
              onClick={handleBackspaceClick}
              className="w-[14%] max-w-[58px] h-10 sm:h-12 rounded-lg bg-stone-900 text-stone-400 border border-stone-800 hover:border-red-500/50 flex items-center justify-center active:scale-90 cursor-pointer"
            >
              <Delete className="w-4 h-4" />
            </button>
            {row3.map((k) => (
              <button
                key={k}
                onClick={() => handleKeyClick(k)}
                className={`w-[9%] max-w-[42px] h-10 sm:h-12 rounded-lg font-mono font-bold text-sm sm:text-base border transition-all duration-75 active:scale-90 cursor-pointer ${
                  activeKey === k
                    ? 'bg-amber-500 text-stone-950 border-amber-300 shadow-md scale-95'
                    : 'bg-stone-900/90 text-stone-200 border-stone-800 hover:border-amber-500/50 hover:bg-stone-800'
                }`}
              >
                {k}
              </button>
            ))}
            <button
              onClick={handleEnterClick}
              className="w-[14%] max-w-[58px] h-10 sm:h-12 rounded-lg bg-amber-950/80 text-amber-400 border border-amber-600/50 hover:bg-amber-900 flex items-center justify-center font-mono font-bold text-xs active:scale-90 cursor-pointer"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Spacebar Row */}
          <div className="flex justify-center pt-0.5">
            <button
              onClick={() => handleKeyClick(' ')}
              className="w-3/5 h-9 rounded-lg bg-stone-900 text-stone-400 border border-stone-800 hover:border-amber-500/50 text-xs font-mono font-bold active:scale-95 cursor-pointer"
            >
              SPACE (STRIKE)
            </button>
          </div>
        </div>
      )}

      {/* Keyboard Body: Split Thumb Layout */}
      {keyboardLayout === 'split' && (
        <div className="grid grid-cols-2 gap-4 pt-1">
          {/* Left Thumb Cluster */}
          <div className="space-y-1.5">
            {splitLeft.map((r, rIdx) => (
              <div key={rIdx} className="flex space-x-1">
                {r.map((k) => (
                  <button
                    key={k}
                    onClick={() => handleKeyClick(k)}
                    className="flex-1 h-10 sm:h-12 rounded-lg bg-stone-900 text-stone-200 border border-stone-800 font-mono font-bold text-sm active:scale-90 cursor-pointer hover:border-amber-500/40"
                  >
                    {k}
                  </button>
                ))}
              </div>
            ))}
            <button
              onClick={() => handleKeyClick(' ')}
              className="w-full h-8 rounded-lg bg-stone-900 text-stone-400 border border-stone-800 text-xs font-mono active:scale-95"
            >
              SPACE [L]
            </button>
          </div>

          {/* Right Thumb Cluster */}
          <div className="space-y-1.5">
            {splitRight.map((r, rIdx) => (
              <div key={rIdx} className="flex space-x-1 justify-end">
                {r.map((k) => (
                  <button
                    key={k}
                    onClick={() => handleKeyClick(k)}
                    className="flex-1 h-10 sm:h-12 rounded-lg bg-stone-900 text-stone-200 border border-stone-800 font-mono font-bold text-sm active:scale-90 cursor-pointer hover:border-amber-500/40"
                  >
                    {k}
                  </button>
                ))}
                {rIdx === 2 && (
                  <button
                    onClick={handleBackspaceClick}
                    className="px-3 h-10 sm:h-12 rounded-lg bg-stone-900 text-stone-400 border border-stone-800 active:scale-90"
                  >
                    <Delete className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            <div className="flex space-x-1">
              <button
                onClick={() => handleKeyClick(' ')}
                className="flex-1 h-8 rounded-lg bg-stone-900 text-stone-400 border border-stone-800 text-xs font-mono active:scale-95"
              >
                SPACE [R]
              </button>
              <button
                onClick={handleEnterClick}
                className="px-4 h-8 rounded-lg bg-amber-900 text-amber-300 border border-amber-600/50 text-xs font-mono font-bold active:scale-95"
              >
                RET ↵
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
