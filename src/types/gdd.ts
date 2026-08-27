export type GameMode = 'duel' | 'royale' | 'raid';

export type TypewriterClassId = 'mechanical_heavy' | 'neon_speedster' | 'arcane_quill' | 'cyber_hybrid';

export interface TypewriterSkill {
  name: string;
  type: 'passive' | 'ultimate' | 'special';
  description: string;
  effectDetail: string;
  cooldownOrCharge: string;
  iconName: string;
}

export interface TypewriterClass {
  id: TypewriterClassId;
  name: string;
  title: string;
  theme: 'steampunk' | 'cyberpunk' | 'arcane-tech' | 'hybrid';
  avatarIcon: string;
  lore: string;
  baseHp: number;
  baseArmor: number;
  critMultiplier: number;
  overdriveChargeRate: number; // multiplier
  attackType: string;
  projectileName: string;
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    bgGradient: string;
  };
  passive: TypewriterSkill;
  ultimate: TypewriterSkill;
  specialPunctuationBonus: {
    symbol: string;
    effect: string;
  };
  soundPreset: 'mechanical_clack' | 'cyber_plasma' | 'heavy_thock' | 'brass_chime';
}

export interface CombatStats {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  currentStreak: number;
  maxStreak: number;
  totalDamageDealt: number;
  criticalHits: number;
  punctuationsTriggered: number;
  jamsCleared: number;
  ultimatesCast: number;
}

export interface Combatant {
  id: string;
  name: string;
  isPlayer: boolean;
  classData: TypewriterClass;
  currentHp: number;
  maxHp: number;
  shieldHp: number;
  overdriveCharge: number; // 0 - 100
  isJam: boolean;
  statusEffects: Array<{
    id: string;
    name: string;
    durationSeconds: number;
    type: 'buff' | 'debuff';
    icon: string;
  }>;
  currentWpm: number;
  targetId?: string;
  isDead: boolean;
}

export interface BossRaidSpec {
  name: string;
  title: string;
  totalHp: number;
  currentHp: number;
  timerSeconds: number;
  currentPhase: number;
  totalPhases: number;
  staggerGauge: number; // 0 - 100
  isStaggered: boolean;
  activeTelegraph?: {
    name: string;
    phraseToDefuse: string;
    remainingTime: number;
    totalTime: number;
    damageOnFail: number;
  };
}

export interface PunctuationEffect {
  char: string;
  name: string;
  effectDescription: string;
  combatImpact: string;
  color: string;
}

export interface GDDSection {
  id: string;
  title: string;
  category: 'Overview' | 'Core Combat' | 'Game Modes' | 'Typewriter Roster' | 'Mobile Ergonomics' | 'Economy & Live Ops';
  icon: string;
  summary: string;
  contentMarkdown?: string;
}
