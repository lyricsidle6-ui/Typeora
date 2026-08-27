export interface CombatWord {
  text: string;
  category: 'standard' | 'speed' | 'heavy' | 'punctuation' | 'tech' | 'cyberpunk' | 'steampunk';
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  baseDamage: number;
}

export const COMBAT_WORDS_POOL: CombatWord[] = [
  // Steampunk Kinetic Words
  { text: 'boiler', category: 'steampunk', difficulty: 'easy', baseDamage: 45 },
  { text: 'cogwheel', category: 'steampunk', difficulty: 'easy', baseDamage: 55 },
  { text: 'pressure', category: 'steampunk', difficulty: 'medium', baseDamage: 70 },
  { text: 'typebar!', category: 'punctuation', difficulty: 'medium', baseDamage: 95 },
  { text: 'platen#core', category: 'punctuation', difficulty: 'hard', baseDamage: 130 },
  { text: 'hydraulic', category: 'steampunk', difficulty: 'medium', baseDamage: 80 },
  { text: 'escapement', category: 'steampunk', difficulty: 'hard', baseDamage: 110 },
  { text: 'locomotive', category: 'steampunk', difficulty: 'medium', baseDamage: 85 },
  { text: 'steam@piston', category: 'punctuation', difficulty: 'hard', baseDamage: 140 },
  { text: 'chronometer', category: 'steampunk', difficulty: 'hard', baseDamage: 115 },
  { text: 'clockwork!', category: 'punctuation', difficulty: 'medium', baseDamage: 100 },

  // Cyberpunk & High-Tech
  { text: 'cyber', category: 'cyberpunk', difficulty: 'easy', baseDamage: 40 },
  { text: 'glitch', category: 'cyberpunk', difficulty: 'easy', baseDamage: 50 },
  { text: 'matrix', category: 'cyberpunk', difficulty: 'easy', baseDamage: 55 },
  { text: 'synapse!', category: 'punctuation', difficulty: 'medium', baseDamage: 90 },
  { text: 'quantum#sync', category: 'punctuation', difficulty: 'hard', baseDamage: 135 },
  { text: 'holographic', category: 'cyberpunk', difficulty: 'medium', baseDamage: 85 },
  { text: 'overclock', category: 'cyberpunk', difficulty: 'medium', baseDamage: 75 },
  { text: 'diode@flux', category: 'punctuation', difficulty: 'hard', baseDamage: 125 },
  { text: 'nanotech', category: 'cyberpunk', difficulty: 'medium', baseDamage: 70 },
  { text: 'hyperdrive!', category: 'punctuation', difficulty: 'hard', baseDamage: 120 },
  { text: 'subroutine', category: 'cyberpunk', difficulty: 'medium', baseDamage: 80 },
  { text: 'mainframe#grid', category: 'punctuation', difficulty: 'hard', baseDamage: 145 },

  // Arcane Runic & Mystic Inscription
  { text: 'scroll', category: 'standard', difficulty: 'easy', baseDamage: 45 },
  { text: 'grimoire', category: 'tech', difficulty: 'medium', baseDamage: 75 },
  { text: 'cipher&glyph', category: 'punctuation', difficulty: 'hard', baseDamage: 130 },
  { text: 'alchemical', category: 'tech', difficulty: 'medium', baseDamage: 85 },
  { text: 'incantation!', category: 'punctuation', difficulty: 'hard', baseDamage: 125 },
  { text: 'talisman', category: 'tech', difficulty: 'medium', baseDamage: 65 },
  { text: 'parchment@aegis', category: 'punctuation', difficulty: 'hard', baseDamage: 140 },
  { text: 'transmute', category: 'tech', difficulty: 'medium', baseDamage: 80 },

  // Speed Burst Combos
  { text: 'clack', category: 'speed', difficulty: 'easy', baseDamage: 40 },
  { text: 'strike', category: 'speed', difficulty: 'easy', baseDamage: 50 },
  { text: 'ribbon', category: 'speed', difficulty: 'easy', baseDamage: 50 },
  { text: 'keystroke!', category: 'punctuation', difficulty: 'medium', baseDamage: 95 },
  { text: 'carriage#ding', category: 'punctuation', difficulty: 'hard', baseDamage: 135 },
  { text: 'velocity', category: 'speed', difficulty: 'medium', baseDamage: 70 },
  { text: 'tactile', category: 'speed', difficulty: 'easy', baseDamage: 55 },
  { text: 'overdrive!', category: 'punctuation', difficulty: 'hard', baseDamage: 120 },
  { text: 'mechanical', category: 'steampunk', difficulty: 'medium', baseDamage: 85 },
  { text: 'capacitor&surge', category: 'punctuation', difficulty: 'hard', baseDamage: 150 },
];

export const BOSS_RAID_PHRASES = [
  "OVERHEAT THE HYDRAULIC CORE WITH PERSISTENT VOLTAGE!",
  "DECODE THE APOCRYPHAL CENSOR CIPHER BEFORE TIME RUNS OUT!",
  "CHANNEL FULL PRESSURE THROUGH THE ESCAPEMENT GEARBOX NOW!",
  "DEFLECT THE BIO-SYNTHETIC STEAM ROAR WITH RUNIC SHIELDS!",
  "STRIKE WITH MAXIMUM VELOCITY TO SHATTER TITAN PLATING!",
];
