import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { 
  Swords, 
  Trophy, 
  RotateCcw, 
  Flame, 
  Zap, 
  Shield, 
  Skull, 
  Users, 
  Crosshair,
  Crown,
  Play,
  Gauge,
  Sparkles,
  Info
} from 'lucide-react';
import { GameMode, TypewriterClassId, CombatStats, Combatant, BossRaidSpec } from '../../types/gdd';
import { TYPEWRITER_CLASSES } from '../../data/typewriterClasses';
import { COMBAT_WORDS_POOL, BOSS_RAID_PHRASES, CombatWord } from '../../data/wordsDictionary';
import { soundManager } from '../../services/audioEngine';
import { TypewriterChassis } from './TypewriterChassis';
import { VirtualKeyboard } from './VirtualKeyboard';

interface CombatArenaProps {
  initialClassId?: TypewriterClassId;
  onGoToArmory?: () => void;
}

export const CombatArena: React.FC<CombatArenaProps> = ({ 
  initialClassId = 'neon_speedster',
  onGoToArmory 
}) => {
  // Game Configuration State
  const [gameMode, setGameMode] = useState<GameMode>('duel');
  const [playerClassId, setPlayerClassId] = useState<TypewriterClassId>(initialClassId);
  const [botDifficulty, setBotDifficulty] = useState<'recruit' | 'veteran' | 'master'>('veteran');
  const [keyboardLayout, setKeyboardLayout] = useState<'standard' | 'split' | 'bluetooth'>('standard');
  const [gameState, setGameState] = useState<'lobby' | 'fighting' | 'gameover'>('lobby');
  const [winner, setWinner] = useState<string | null>(null);

  // Combatants State
  const [playerHp, setPlayerHp] = useState<number>(2000);
  const [playerShield, setPlayerShield] = useState<number>(0);
  const [playerOverdrive, setPlayerOverdrive] = useState<number>(0);
  const [isPlayerJam, setIsPlayerJam] = useState<boolean>(false);
  const [playerDamageFlash, setPlayerDamageFlash] = useState<number | null>(null);

  // Enemy / Opponents State (For 1v1 and Battle Royale)
  const [opponents, setOpponents] = useState<Combatant[]>([]);
  const [selectedTargetId, setSelectedTargetId] = useState<string>('bot_1');
  const [opponentDamageFlash, setOpponentDamageFlash] = useState<{ [id: string]: number | null }>({});

  // Boss Raid State
  const [bossSpec, setBossSpec] = useState<BossRaidSpec>({
    name: 'Chrono-Censor Kraken',
    title: 'Apocryphal Lexicon Titan',
    totalHp: 8000,
    currentHp: 8000,
    timerSeconds: 90,
    currentPhase: 1,
    totalPhases: 3,
    staggerGauge: 0,
    isStaggered: false,
  });

  // Battle Royale Zone Collapse State
  const [zoneTimer, setZoneTimer] = useState<number>(20);
  const [zoneRadius, setZoneRadius] = useState<number>(100); // 100% down to 20%

  // Real-Time Typing Engine State
  const [currentWord, setCurrentWord] = useState<CombatWord>(COMBAT_WORDS_POOL[0]);
  const [inputBuffer, setInputBuffer] = useState<string>('');
  const [wordQueue, setWordQueue] = useState<CombatWord[]>([]);
  const [consecutiveTypos, setConsecutiveTypos] = useState<number>(0);

  // Combat Telemetry / Statistics
  const [combatStats, setCombatStats] = useState<CombatStats>({
    wpm: 0,
    rawWpm: 0,
    accuracy: 100,
    currentStreak: 0,
    maxStreak: 0,
    totalDamageDealt: 0,
    criticalHits: 0,
    punctuationsTriggered: 0,
    jamsCleared: 0,
    ultimatesCast: 0,
  });

  // Timestamps for WPM calculation
  const startTimeRef = useRef<number>(Date.now());
  const totalCharactersTypedRef = useRef<number>(0);
  const totalTyposCountRef = useRef<number>(0);
  const activeAttackingRef = useRef<boolean>(false);
  const [isAttackingVisual, setIsAttackingVisual] = useState<boolean>(false);
  const [floatingCombatEffects, setFloatingCombatEffects] = useState<Array<{ id: number; text: string; color: string }>>([]);

  const playerClass = TYPEWRITER_CLASSES[playerClassId] || TYPEWRITER_CLASSES.neon_speedster;

  // Initialize Word Queue
  const generateNewWord = useCallback((): CombatWord => {
    const randIdx = Math.floor(Math.random() * COMBAT_WORDS_POOL.length);
    return COMBAT_WORDS_POOL[randIdx];
  }, []);

  // Initialize Game Session
  const startCombat = useCallback(() => {
    soundManager.playCarriageBell();
    const pClass = TYPEWRITER_CLASSES[playerClassId];
    setPlayerHp(pClass.baseHp);
    setPlayerShield(0);
    setPlayerOverdrive(0);
    setIsPlayerJam(false);
    setPlayerDamageFlash(null);

    // Setup Opponents depending on Game Mode
    if (gameMode === 'duel') {
      const botClassKey = playerClassId === 'neon_speedster' ? 'mechanical_heavy' : 'neon_speedster';
      const botClass = TYPEWRITER_CLASSES[botClassKey];
      setOpponents([
        {
          id: 'bot_1',
          name: `Rival: ${botClass.name.split(' ')[0]}`,
          isPlayer: false,
          classData: botClass,
          currentHp: botClass.baseHp,
          maxHp: botClass.baseHp,
          shieldHp: 0,
          overdriveCharge: 0,
          isJam: false,
          statusEffects: [],
          currentWpm: botDifficulty === 'recruit' ? 45 : botDifficulty === 'veteran' ? 75 : 110,
          isDead: false,
        },
      ]);
      setSelectedTargetId('bot_1');
    } else if (gameMode === 'royale') {
      setOpponents([
        {
          id: 'bot_1',
          name: 'Vapor-99 (North)',
          isPlayer: false,
          classData: TYPEWRITER_CLASSES.neon_speedster,
          currentHp: 1600,
          maxHp: 1600,
          shieldHp: 0,
          overdriveCharge: 10,
          isJam: false,
          statusEffects: [],
          currentWpm: 60,
          isDead: false,
        },
        {
          id: 'bot_2',
          name: 'CastIron-X (East)',
          isPlayer: false,
          classData: TYPEWRITER_CLASSES.mechanical_heavy,
          currentHp: 2400,
          maxHp: 2400,
          shieldHp: 0,
          overdriveCharge: 0,
          isJam: false,
          statusEffects: [],
          currentWpm: 50,
          isDead: false,
        },
        {
          id: 'bot_3',
          name: 'Grimoire-Z (West)',
          isPlayer: false,
          classData: TYPEWRITER_CLASSES.arcane_quill,
          currentHp: 1850,
          maxHp: 1850,
          shieldHp: 0,
          overdriveCharge: 25,
          isJam: false,
          statusEffects: [],
          currentWpm: 65,
          isDead: false,
        },
      ]);
      setSelectedTargetId('bot_1');
      setZoneRadius(100);
      setZoneTimer(20);
    } else if (gameMode === 'raid') {
      setBossSpec({
        name: 'Chrono-Censor Kraken',
        title: 'Apocryphal Lexicon Titan',
        totalHp: 8000,
        currentHp: 8000,
        timerSeconds: 90,
        currentPhase: 1,
        totalPhases: 3,
        staggerGauge: 0,
        isStaggered: false,
        activeTelegraph: {
          name: 'Ink Nova Meltdown',
          phraseToDefuse: 'DECODE CIPHER NOW!',
          remainingTime: 12,
          totalTime: 12,
          damageOnFail: 650,
        },
      });
    }

    const firstWord = generateNewWord();
    const queue = [generateNewWord(), generateNewWord(), generateNewWord()];
    setCurrentWord(firstWord);
    setWordQueue(queue);
    setInputBuffer('');
    setConsecutiveTypos(0);

    startTimeRef.current = Date.now();
    totalCharactersTypedRef.current = 0;
    totalTyposCountRef.current = 0;

    setCombatStats({
      wpm: 0,
      rawWpm: 0,
      accuracy: 100,
      currentStreak: 0,
      maxStreak: 0,
      totalDamageDealt: 0,
      criticalHits: 0,
      punctuationsTriggered: 0,
      jamsCleared: 0,
      ultimatesCast: 0,
    });

    setWinner(null);
    setGameState('fighting');
  }, [gameMode, playerClassId, botDifficulty, generateNewWord]);

  // Spawn visual floating damage / effect text
  const addFloatingEffect = (text: string, color: string = '#f59e0b') => {
    const id = Date.now() + Math.random();
    setFloatingCombatEffects((prev) => [...prev.slice(-4), { id, text, color }]);
    setTimeout(() => {
      setFloatingCombatEffects((prev) => prev.filter((e) => e.id !== id));
    }, 1200);
  };

  // Execute Player Word Attack
  const handleWordCompleted = () => {
    soundManager.playCarriageBell();
    setIsAttackingVisual(true);
    setTimeout(() => setIsAttackingVisual(false), 200);

    const elapsedMinutes = Math.max(0.1, (Date.now() - startTimeRef.current) / 60000);
    const currentWpm = Math.round((totalCharactersTypedRef.current / 5) / elapsedMinutes);
    const totalTyped = totalCharactersTypedRef.current;
    const accuracy = totalTyped > 0 
      ? Math.max(50, Math.round(((totalTyped - totalTyposCountRef.current) / totalTyped) * 100))
      : 100;

    const streak = combatStats.currentStreak + 1;
    const newMaxStreak = Math.max(streak, combatStats.maxStreak);

    // Calculate Streak Multiplier (1.0 -> 2.0 max)
    let streakMod = 1.0;
    if (streak >= 30) streakMod = 2.0;
    else if (streak >= 20) streakMod = 1.6;
    else if (streak >= 10) streakMod = 1.35;
    else if (streak >= 5) streakMod = 1.15;

    // Check Punctuation Triggers in word
    let isCrit = false;
    let punctuationDmgBonus = 0;
    const wordText = currentWord.text;

    if (wordText.includes('!')) {
      isCrit = true;
      soundManager.playCriticalImpact();
      addFloatingEffect('CRITICAL EXPLOSION! 200%', '#ef4444');
    }
    if (wordText.includes('@')) {
      setPlayerShield((prev) => Math.min(600, prev + 350));
      soundManager.playShieldDeflect();
      addFloatingEffect('AEGIS SHIELD +350 HP', '#3b82f6');
    }
    if (wordText.includes('#')) {
      punctuationDmgBonus += 50;
      soundManager.playSteamHiss();
      addFloatingEffect('ARMOR SHRED 100%', '#f59e0b');
    }
    if (wordText.includes('$')) {
      setPlayerOverdrive((prev) => Math.min(100, prev + 25));
      soundManager.playUltimateCast();
      addFloatingEffect('OVERDRIVE SIPHON +25%', '#10b981');
    }
    if (wordText.includes('&')) {
      addFloatingEffect('CHAIN VOLTAGE ARC!', '#8b5cf6');
    }

    // Damage Formula calculation
    const baseWordPower = currentWord.baseDamage + punctuationDmgBonus;
    const wpmMod = 1 + currentWpm / 100;
    const accMod = Math.pow(accuracy / 100, 1.5);
    const critMod = isCrit ? playerClass.critMultiplier : 1.0;

    let finalDamage = Math.round(baseWordPower * wpmMod * accMod * streakMod * critMod);

    // Apply Overdrive Gain
    setPlayerOverdrive((prev) => Math.min(100, prev + Math.round(8 * playerClass.overdriveChargeRate)));

    // Apply Damage to Target(s)
    if (gameMode === 'duel' || gameMode === 'royale') {
      setOpponents((prev) => {
        return prev.map((opp) => {
          if (opp.id === selectedTargetId && !opp.isDead) {
            const rawDmg = Math.max(10, finalDamage - (wordText.includes('#') ? 0 : opp.classData.baseArmor));
            const newHp = Math.max(0, opp.currentHp - rawDmg);
            
            // Trigger damage flash on opponent
            setOpponentDamageFlash((f) => ({ ...f, [opp.id]: rawDmg }));
            setTimeout(() => setOpponentDamageFlash((f) => ({ ...f, [opp.id]: null })), 400);

            return {
              ...opp,
              currentHp: newHp,
              isDead: newHp <= 0,
            };
          }
          return opp;
        });
      });
    } else if (gameMode === 'raid') {
      // Apply Damage to Raid Boss
      const raidDmg = bossSpec.isStaggered ? finalDamage * 2 : finalDamage;
      setBossSpec((prev) => {
        const nextHp = Math.max(0, prev.currentHp - raidDmg);
        const nextStagger = prev.isStaggered ? prev.staggerGauge : Math.min(100, prev.staggerGauge + 8);
        return {
          ...prev,
          currentHp: nextHp,
          staggerGauge: nextStagger,
          isStaggered: nextStagger >= 100 ? true : prev.isStaggered,
        };
      });
      addFloatingEffect(`-${raidDmg} TITAN DMG!`, '#f59e0b');
    }

    // Update Telemetry Stats
    setCombatStats((prev) => ({
      ...prev,
      wpm: currentWpm,
      accuracy,
      currentStreak: streak,
      maxStreak: newMaxStreak,
      totalDamageDealt: prev.totalDamageDealt + finalDamage,
      criticalHits: prev.criticalHits + (isCrit ? 1 : 0),
      punctuationsTriggered: prev.punctuationsTriggered + (wordText.match(/[!@#$%&?]/) ? 1 : 0),
    }));

    // Advance Queue
    setInputBuffer('');
    setConsecutiveTypos(0);
    const nextWord = wordQueue[0];
    const newQueue = [...wordQueue.slice(1), generateNewWord()];
    setCurrentWord(nextWord);
    setWordQueue(newQueue);
  };

  // Player Trigger Ultimate
  const handleTriggerUltimate = () => {
    if (playerOverdrive < 100) return;
    soundManager.playUltimateCast();
    setPlayerOverdrive(0);
    addFloatingEffect(`ULTIMATE: ${playerClass.ultimate.name.toUpperCase()}!`, '#22d3ee');

    setCombatStats((prev) => ({ ...prev, ultimatesCast: prev.ultimatesCast + 1 }));

    // Huge damage burst to target / arena
    const ultDamage = 850;
    if (gameMode === 'duel' || gameMode === 'royale') {
      setOpponents((prev) =>
        prev.map((opp) => {
          if (opp.id === selectedTargetId) {
            const nextHp = Math.max(0, opp.currentHp - ultDamage);
            return { ...opp, currentHp: nextHp, isDead: nextHp <= 0 };
          }
          return opp;
        })
      );
    } else if (gameMode === 'raid') {
      setBossSpec((prev) => ({ ...prev, currentHp: Math.max(0, prev.currentHp - ultDamage * 1.5) }));
    }
  };

  // Handle Touch/Hardware Key Press
  const handleCharInput = (char: string) => {
    if (gameState !== 'fighting') return;
    if (isPlayerJam) {
      soundManager.playTypoJam();
      return;
    }

    const targetText = currentWord.text;
    const nextIndex = inputBuffer.length;
    const expectedChar = targetText[nextIndex];

    totalCharactersTypedRef.current += 1;

    if (char.toLowerCase() === expectedChar?.toLowerCase()) {
      // Correct character
      const nextBuffer = inputBuffer + expectedChar;
      setInputBuffer(nextBuffer);
      setConsecutiveTypos(0);

      // If entire word completed
      if (nextBuffer.length === targetText.length) {
        handleWordCompleted();
      }
    } else {
      // Typo
      totalTyposCountRef.current += 1;
      soundManager.playTypoJam();
      const nextTypos = consecutiveTypos + 1;
      setConsecutiveTypos(nextTypos);

      // Check Jam threshold (3 consecutive typos)
      if (nextTypos >= 3) {
        setIsPlayerJam(true);
        soundManager.playSteamHiss();
        addFloatingEffect('TYPEBARS JAMMED!', '#ef4444');
      }
    }
  };

  const handleBackspace = () => {
    if (inputBuffer.length > 0) {
      setInputBuffer((prev) => prev.slice(0, -1));
    }
  };

  const handleVentJam = () => {
    setIsPlayerJam(false);
    setConsecutiveTypos(0);
    setInputBuffer('');
    soundManager.playSteamHiss();
    addFloatingEffect('STEAM VENTED - READY', '#10b981');
    setCombatStats((prev) => ({ ...prev, jamsCleared: prev.jamsCleared + 1 }));
  };

  const handleDodge = () => {
    addFloatingEffect('EVADED ATTACK!', '#38bdf8');
  };

  // Global Hardware Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'fighting') return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape' || (e.key === ' ' && isPlayerJam)) {
        e.preventDefault();
        handleVentJam();
      } else if (e.key.length === 1) {
        e.preventDefault();
        soundManager.playKeyStroke(e.key);
        handleCharInput(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, isPlayerJam, inputBuffer, currentWord]);

  // AI Opponents Combat Loop & Damage Tick Simulation
  useEffect(() => {
    if (gameState !== 'fighting') return;

    const botInterval = setInterval(() => {
      // Simulate opponent firing attacks
      opponents.forEach((opp) => {
        if (opp.isDead) return;

        // Bot attack roll based on WPM
        const chance = opp.currentWpm / 150;
        if (Math.random() < chance) {
          const rawIncoming = Math.round(30 + Math.random() * 40);
          setPlayerHp((prevHp) => {
            let actualDmg = rawIncoming;
            // Shield absorb first
            setPlayerShield((curShield) => {
              if (curShield > 0) {
                const absorbed = Math.min(curShield, actualDmg);
                actualDmg -= absorbed;
                return curShield - absorbed;
              }
              return 0;
            });

            // Player armor mitigation
            const mitigated = Math.max(5, actualDmg - Math.round(playerClass.baseArmor * 0.4));
            const nextHp = Math.max(0, prevHp - mitigated);

            setPlayerDamageFlash(mitigated);
            setTimeout(() => setPlayerDamageFlash(null), 300);

            return nextHp;
          });
        }
      });

      // Boss Raid Tick
      if (gameMode === 'raid' && bossSpec.currentHp > 0) {
        setBossSpec((prev) => {
          if (prev.timerSeconds <= 1) {
            setGameState('gameover');
            setWinner('Boss: Chrono-Censor Kraken');
          }
          return { ...prev, timerSeconds: Math.max(0, prev.timerSeconds - 1) };
        });

        // Boss attacks player periodically
        if (Math.random() < 0.35 && !bossSpec.isStaggered) {
          const bossDmg = Math.round(45 + Math.random() * 30);
          setPlayerHp((p) => Math.max(0, p - bossDmg));
          setPlayerDamageFlash(bossDmg);
          setTimeout(() => setPlayerDamageFlash(null), 300);
        }
      }

      // Battle Royale Zone Collapse Tick
      if (gameMode === 'royale') {
        setZoneTimer((prev) => {
          if (prev <= 1) {
            setZoneRadius((r) => Math.max(20, r - 15));
            addFloatingEffect('ZONE COLLAPSING!', '#ef4444');
            return 20;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(botInterval);
  }, [gameState, opponents, gameMode, bossSpec.currentHp, bossSpec.isStaggered, playerClass]);

  // Check Game Over Conditions
  useEffect(() => {
    if (gameState !== 'fighting') return;

    if (playerHp <= 0) {
      setGameState('gameover');
      setWinner('Defeat: Chassis Destroyed');
      soundManager.playTypoJam();
      return;
    }

    if (gameMode === 'duel' || gameMode === 'royale') {
      const aliveOpponents = opponents.filter((o) => !o.isDead);
      if (aliveOpponents.length === 0) {
        setGameState('gameover');
        setWinner('Victory: Grandmaster Scribe!');
        soundManager.playVictoryFanfare();
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      }
    } else if (gameMode === 'raid') {
      if (bossSpec.currentHp <= 0) {
        setGameState('gameover');
        setWinner('Titan Scriptorium Cleared!');
        soundManager.playVictoryFanfare();
        confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
      }
    }
  }, [playerHp, opponents, bossSpec.currentHp, gameMode, gameState]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Combat Mode & Class Selector Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-stone-950/80 border border-amber-500/30">
        
        {/* Mode Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono uppercase text-stone-400 font-bold hidden sm:inline">Mode:</span>
          {(['duel', 'royale', 'raid'] as GameMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => {
                if (gameState === 'fighting') return;
                setGameMode(mode);
                soundManager.playKeyStroke('1');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono uppercase transition-all cursor-pointer ${
                gameMode === mode
                  ? 'bg-amber-600 text-stone-950 shadow-md shadow-amber-900/50'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
              }`}
            >
              {mode === 'duel' && '1v1 Ranked Duel'}
              {mode === 'royale' && '4P Battle Royale'}
              {mode === 'raid' && 'Co-Op Boss Raid'}
            </button>
          ))}
        </div>

        {/* Class Switcher & Bot Difficulty */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 text-xs font-mono">
            <span className="text-stone-400">Class:</span>
            <select
              value={playerClassId}
              onChange={(e) => setPlayerClassId(e.target.value as TypewriterClassId)}
              disabled={gameState === 'fighting'}
              className="bg-stone-900 border border-stone-800 rounded-lg px-2.5 py-1 text-amber-300 font-bold focus:outline-none"
            >
              {Object.values(TYPEWRITER_CLASSES).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.title.split(' ')[1]})
                </option>
              ))}
            </select>
          </div>

          {gameMode === 'duel' && (
            <div className="flex items-center space-x-1 text-xs font-mono">
              <span className="text-stone-400">AI Bot:</span>
              <select
                value={botDifficulty}
                onChange={(e) => setBotDifficulty(e.target.value as 'recruit' | 'veteran' | 'master')}
                disabled={gameState === 'fighting'}
                className="bg-stone-900 border border-stone-800 rounded-lg px-2 py-1 text-cyan-300 font-bold focus:outline-none"
              >
                <option value="recruit">Recruit (45 WPM)</option>
                <option value="veteran">Veteran (75 WPM)</option>
                <option value="master">Master (110 WPM)</option>
              </select>
            </div>
          )}

          {gameState !== 'fighting' ? (
            <button
              onClick={startCombat}
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-amber-950 cursor-pointer active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-stone-950" />
              <span>START MATCH</span>
            </button>
          ) : (
            <button
              onClick={() => setGameState('lobby')}
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-mono cursor-pointer"
            >
              Surrender / Reset
            </button>
          )}
        </div>

      </div>

      {/* Floating Combat Effects Notifications */}
      <div className="fixed top-20 right-8 pointer-events-none z-50 space-y-1.5">
        {floatingCombatEffects.map((item) => (
          <div
            key={item.id}
            style={{ borderColor: item.color, color: item.color }}
            className="px-3 py-1 rounded-lg bg-stone-950/90 border font-mono text-xs font-bold shadow-lg animate-bounce"
          >
            {item.text}
          </div>
        ))}
      </div>

      {/* MAIN COMBAT ARENA STAGE (45% Viewport Equivalent) */}
      <div className="relative rounded-3xl border border-stone-800 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 p-4 sm:p-6 shadow-2xl overflow-hidden min-h-[360px] flex flex-col justify-between">
        
        {/* Background Ambient FX */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/15 via-transparent to-transparent pointer-events-none" />
        
        {/* Stage Header / Live Telemetry Meter */}
        <div className="relative z-10 flex items-center justify-between border-b border-stone-800/80 pb-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 text-xs font-mono text-stone-300">
              <Gauge className="w-4 h-4 text-amber-400" />
              <span>WPM: <strong className="text-amber-300 text-sm">{combatStats.wpm}</strong></span>
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-mono text-stone-300">
              <span>ACC: <strong className="text-cyan-300 text-sm">{combatStats.accuracy}%</strong></span>
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-mono text-stone-300">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>STREAK: <strong className="text-amber-400 text-sm">{combatStats.currentStreak}x</strong></span>
            </div>
          </div>

          {gameMode === 'royale' && (
            <div className="flex items-center space-x-2 text-xs font-mono text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span>Zone Shrink: {zoneTimer}s ({zoneRadius}%)</span>
            </div>
          )}

          {gameMode === 'raid' && (
            <div className="flex items-center space-x-2 text-xs font-mono text-purple-400">
              <Crown className="w-4 h-4 text-amber-400" />
              <span>Titan Timer: {bossSpec.timerSeconds}s</span>
            </div>
          )}
        </div>

        {/* Combat Display Arena: Player Chassis vs Opponents */}
        <div className="relative z-10 my-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Player Side */}
          <div className="flex flex-col items-center">
            <TypewriterChassis
              classData={playerClass}
              currentHp={playerHp}
              maxHp={playerClass.baseHp}
              shieldHp={playerShield}
              overdriveCharge={playerOverdrive}
              isJam={isPlayerJam}
              isPlayer={true}
              activeKeyChar={inputBuffer.slice(-1)}
              isAttacking={isAttackingVisual}
              lastDamageTaken={playerDamageFlash}
              name={`YOU (${playerClass.name.split(' ')[0]})`}
            />
          </div>

          {/* Opponent Side (Duel / Royale / Boss) */}
          <div className="flex flex-col items-center justify-center">
            
            {gameMode === 'duel' && opponents[0] && (
              <TypewriterChassis
                classData={opponents[0].classData}
                currentHp={opponents[0].currentHp}
                maxHp={opponents[0].maxHp}
                shieldHp={opponents[0].shieldHp}
                overdriveCharge={opponents[0].overdriveCharge}
                isJam={opponents[0].isJam}
                isPlayer={false}
                lastDamageTaken={opponentDamageFlash[opponents[0].id]}
                name={opponents[0].name}
              />
            )}

            {gameMode === 'royale' && (
              <div className="w-full grid grid-cols-3 gap-2">
                {opponents.map((opp) => (
                  <div
                    key={opp.id}
                    onClick={() => setSelectedTargetId(opp.id)}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                      selectedTargetId === opp.id
                        ? 'bg-red-950/70 border-red-500 shadow-md scale-102'
                        : 'bg-stone-900/80 border-stone-800 opacity-80'
                    } ${opp.isDead ? 'opacity-30 grayscale cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                      <span className="text-stone-200 font-bold truncate">{opp.name}</span>
                      {selectedTargetId === opp.id && <Crosshair className="w-3.5 h-3.5 text-red-400" />}
                    </div>
                    <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden border border-stone-800">
                      <div
                        className="h-full bg-red-500"
                        style={{ width: `${(opp.currentHp / opp.maxHp) * 100}%` }}
                      />
                    </div>
                    <div className="text-[10px] font-mono text-stone-400 mt-1 flex justify-between">
                      <span>{Math.round(opp.currentHp)} HP</span>
                      <span className="text-red-400">{opp.isDead ? 'ELIMINATED' : `${opp.currentWpm} WPM`}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {gameMode === 'raid' && (
              <div className="w-full p-4 rounded-2xl border border-purple-500/50 bg-gradient-to-br from-purple-950/70 via-stone-900 to-stone-950 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-purple-300 flex items-center gap-1.5">
                      <Crown className="w-4 h-4 text-amber-400" />
                      {bossSpec.name}
                    </h3>
                    <p className="text-xs text-stone-400 font-mono">{bossSpec.title}</p>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    bossSpec.isStaggered ? 'bg-amber-500 text-stone-950 animate-bounce' : 'bg-stone-800 text-purple-300'
                  }`}>
                    {bossSpec.isStaggered ? '⚡ STAGGERED (2X DPS)' : `Phase ${bossSpec.currentPhase}`}
                  </span>
                </div>

                {/* Boss HP Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono text-stone-300">
                    <span>Boss HP: {Math.round(bossSpec.currentHp)} / {bossSpec.totalHp}</span>
                    <span>{Math.round((bossSpec.currentHp / bossSpec.totalHp) * 100)}%</span>
                  </div>
                  <div className="h-3 w-full bg-stone-950 rounded-full overflow-hidden border border-purple-900">
                    <div
                      className="h-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 transition-all duration-300"
                      style={{ width: `${(bossSpec.currentHp / bossSpec.totalHp) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Stagger Gauge */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-stone-400">
                    <span>Stagger Break Gauge</span>
                    <span>{bossSpec.staggerGauge}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden border border-stone-800">
                    <div
                      className="h-full bg-amber-400 transition-all"
                      style={{ width: `${bossSpec.staggerGauge}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Game Over Screen Modal Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 z-40 bg-stone-950/90 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center p-6 text-center space-y-4">
            <Trophy className="w-12 h-12 text-amber-400 animate-bounce" />
            <h2 className="text-2xl sm:text-3xl font-black text-stone-100">{winner}</h2>
            
            {/* Scorecard */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left w-full max-w-lg font-mono text-xs p-4 rounded-xl bg-stone-900 border border-stone-800">
              <div>
                <span className="text-stone-500 block">Peak WPM</span>
                <span className="font-bold text-amber-300 text-sm">{combatStats.wpm}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Accuracy</span>
                <span className="font-bold text-cyan-300 text-sm">{combatStats.accuracy}%</span>
              </div>
              <div>
                <span className="text-stone-500 block">Max Streak</span>
                <span className="font-bold text-purple-300 text-sm">{combatStats.maxStreak}x</span>
              </div>
              <div>
                <span className="text-stone-500 block">Total Damage</span>
                <span className="font-bold text-emerald-300 text-sm">{combatStats.totalDamageDealt}</span>
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={startCombat}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-lg shadow-amber-950 active:scale-95 transition-all cursor-pointer"
              >
                Play Again
              </button>
              <button
                onClick={() => setGameState('lobby')}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium text-sm border border-stone-700 cursor-pointer"
              >
                Change Mode
              </button>
            </div>
          </div>
        )}

      </div>

      {/* COMBAT WORD QUEUE & HUD (20% Viewport Equivalent) */}
      <div className="p-4 sm:p-6 rounded-2xl border border-stone-800 bg-stone-900/90 shadow-xl space-y-4">
        
        {/* Word Display Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400/80 font-bold">
              Target Prompt • {currentWord.category.toUpperCase()} ({currentWord.baseDamage} DMG)
            </span>
            
            {/* Live Typing Highlight Stream */}
            <div className="text-2xl sm:text-4xl font-mono font-black tracking-wider flex items-center space-x-1">
              {currentWord.text.split('').map((char, index) => {
                const isTyped = index < inputBuffer.length;
                const isCurrent = index === inputBuffer.length;
                return (
                  <span
                    key={index}
                    className={`transition-all duration-75 ${
                      isTyped
                        ? 'text-emerald-400 border-b-2 border-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                        : isCurrent
                        ? 'text-amber-300 border-b-2 border-amber-300 animate-pulse bg-amber-500/10 px-0.5 rounded'
                        : 'text-stone-500'
                    }`}
                  >
                    {char}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Upcoming Words Queue */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono uppercase text-stone-500 hidden sm:inline">Next:</span>
            {wordQueue.map((w, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-stone-950 border border-stone-800 text-xs font-mono text-stone-400"
              >
                {w.text}
              </span>
            ))}
          </div>

        </div>

        {/* Typo Jam Warning Bar */}
        {consecutiveTypos > 0 && !isPlayerJam && (
          <div className="text-xs font-mono text-amber-400 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>Typos: {consecutiveTypos}/3 before Typebar Jam!</span>
          </div>
        )}

      </div>

      {/* VIRTUAL MOBILE KEYBOARD (35% Viewport Equivalent) */}
      <VirtualKeyboard
        onKeyPress={handleCharInput}
        onBackspace={handleBackspace}
        onEnter={handleWordCompleted}
        onTriggerUltimate={handleTriggerUltimate}
        onDodge={handleDodge}
        onVentJam={handleVentJam}
        isOverdriveReady={playerOverdrive >= 100}
        isJam={isPlayerJam}
        keyboardLayout={keyboardLayout}
        setKeyboardLayout={setKeyboardLayout}
      />

    </div>
  );
};
