import { TypewriterClass } from '../types/gdd';

export const TYPEWRITER_CLASSES: Record<string, TypewriterClass> = {
  mechanical_heavy: {
    id: 'mechanical_heavy',
    name: 'Ironclad Remington IX',
    title: 'The Mechanical Heavy',
    theme: 'steampunk',
    avatarIcon: 'ShieldAlert',
    lore: 'Forged in the brass foundries of New Manchester, 1888. Powered by dual high-pressure steam pistons and reinforced cast-iron typebars. It hits slow but strikes with catastrophic, crushing impact.',
    baseHp: 2400,
    baseArmor: 35,
    critMultiplier: 1.5,
    overdriveChargeRate: 1.0,
    attackType: 'Kinetic Steam Cannonade',
    projectileName: 'Solid Brass Slug',
    colorScheme: {
      primary: '#d97706', // amber-600
      secondary: '#78350f', // amber-900
      accent: '#f59e0b', // amber-500
      glow: 'rgba(245, 158, 11, 0.4)',
      bgGradient: 'from-amber-950/60 via-stone-900 to-amber-900/40',
    },
    passive: {
      name: 'Brass Flywheel Plating',
      type: 'passive',
      description: 'Incoming damage is reduced by 1.5% per continuous word streak (caps at 30% damage mitigation).',
      effectDetail: 'Maintains steam pressure as long as accuracy exceeds 95%. When struck, vents excess steam to deal 15% recoil damage.',
      cooldownOrCharge: 'Always Active (Streak-based)',
      iconName: 'ShieldCheck',
    },
    ultimate: {
      name: 'Steam Hammer Overdrive',
      type: 'ultimate',
      description: 'Unleashes a torrential stampede of 100-ton hydraulic keystrokes. For 6 seconds, every typed word triggers explosive AoE shockwaves and renders keys completely immune to jamming.',
      effectDetail: '+50% Attack Power, Knockback Shockwaves, Instant Carriage Reset.',
      cooldownOrCharge: '100% Overdrive Meter',
      iconName: 'Flame',
    },
    specialPunctuationBonus: {
      symbol: '#',
      effect: 'Octothorpe Blast: Pierces 100% of opponent armor and shatters active energy shields.',
    },
    soundPreset: 'mechanical_clack',
  },

  neon_speedster: {
    id: 'neon_speedster',
    name: 'Cyber-Clicker 2099',
    title: 'The Neon Speedster',
    theme: 'cyberpunk',
    avatarIcon: 'Zap',
    lore: 'An illicit optical-switch chassis cobbled together in the neon slums of Neo-Kyoto. Uses frictionless graphene stabilizers and quantum laser diodes to convert ultra-high WPM directly into lethal plasma bursts.',
    baseHp: 1600,
    baseArmor: 10,
    critMultiplier: 2.2,
    overdriveChargeRate: 1.4,
    attackType: 'Sub-Atomic Photon Lasers',
    projectileName: 'Neon Laser Glyph',
    colorScheme: {
      primary: '#06b6d4', // cyan-500
      secondary: '#083344', // cyan-950
      accent: '#22d3ee', // cyan-400
      glow: 'rgba(34, 211, 238, 0.5)',
      bgGradient: 'from-cyan-950/70 via-slate-900 to-teal-950/40',
    },
    passive: {
      name: 'Overclocked Opto-Diode',
      type: 'passive',
      description: 'Attack projectile velocity and critical strike chance scale quadratically when typing above 75 WPM.',
      effectDetail: 'At 100+ WPM: Gains +35% Critical Rate and phantom typing trails that strike twice per 5th word.',
      cooldownOrCharge: 'Dynamic (WPM-dependent)',
      iconName: 'Gauge',
    },
    ultimate: {
      name: 'Hyper-Threaded Strobe Matrix',
      type: 'ultimate',
      description: 'Channels overclocked coolant into the platen roller. For 5 seconds, typing speed limit is unlocked and individual keystrokes fire rapid laser bolts instead of full words.',
      effectDetail: 'Keystroke Rapid-Fire Mode (800 RPM laser spray), +100% Critical Hit Damage.',
      cooldownOrCharge: '100% Overdrive Meter',
      iconName: 'Sparkles',
    },
    specialPunctuationBonus: {
      symbol: '!',
      effect: 'Critical Voltage: Guaranteed 250% critical damage and blinds opponent target for 1.2s.',
    },
    soundPreset: 'cyber_plasma',
  },

  arcane_quill: {
    id: 'arcane_quill',
    name: 'Grimoire Scribe 3000',
    title: 'The Arcane Quill',
    theme: 'arcane-tech',
    avatarIcon: 'Feather',
    lore: 'A forbidden synthesis of ancient alchemical parchment and clockwork hermetic rollers. Infuses each typed sentence with elemental runic glyphs that hex and siphon vitality from rival scribes.',
    baseHp: 1850,
    baseArmor: 18,
    critMultiplier: 1.8,
    overdriveChargeRate: 1.15,
    attackType: 'Ethereal Eldritch Inscriptions',
    projectileName: 'Bioluminescent Rune Orb',
    colorScheme: {
      primary: '#a855f7', // purple-500
      secondary: '#3b0764', // purple-950
      accent: '#c084fc', // purple-400
      glow: 'rgba(192, 132, 252, 0.45)',
      bgGradient: 'from-purple-950/70 via-slate-900 to-fuchsia-950/40',
    },
    passive: {
      name: 'Glyph of Transmutation',
      type: 'passive',
      description: 'Typing special punctuation marks (@, $, &, ?) generates floating elemental sigils that linger and auto-cast debuffs.',
      effectDetail: 'Siphons 20% of all combat damage dealt into health recovery or active mana shields.',
      cooldownOrCharge: 'Triggers on Punctuation',
      iconName: 'Sparkle',
    },
    ultimate: {
      name: 'Curse of the Tower of Babel',
      type: 'ultimate',
      description: 'Inscribes an apocalyptic cipher into the opponent’s queue. For 4.5 seconds, the opponent’s incoming word prompts are scrambled or written in reverse glyphs.',
      effectDetail: 'Disorients opponent typing queue, drains 150 HP/sec, silences rival Ultimate gauge.',
      cooldownOrCharge: '100% Overdrive Meter',
      iconName: 'EyeOff',
    },
    specialPunctuationBonus: {
      symbol: '@',
      effect: 'Aegis Ward: Summons a 450-HP runic barrier and reflects the next 2 incoming projectiles.',
    },
    soundPreset: 'brass_chime',
  },

  cyber_hybrid: {
    id: 'cyber_hybrid',
    name: 'Omni-Platen Hybrid-Z',
    title: 'The Cyber-Steampunk Hybrid',
    theme: 'hybrid',
    avatarIcon: 'Cpu',
    lore: 'The ultimate synthesis: vintage 19th-century bronze gears infused with synthetic neural processors. It dynamically shifts stances between heavy steam pressure and high-frequency plasma discharge.',
    baseHp: 2000,
    baseArmor: 25,
    critMultiplier: 1.75,
    overdriveChargeRate: 1.2,
    attackType: 'Binary Steam Pulse',
    projectileName: 'Thermonuclear Ink Shell',
    colorScheme: {
      primary: '#10b981', // emerald-500
      secondary: '#022c22', // emerald-950
      accent: '#34d399', // emerald-400
      glow: 'rgba(52, 211, 153, 0.45)',
      bgGradient: 'from-emerald-950/70 via-slate-900 to-amber-950/40',
    },
    passive: {
      name: 'Dual-Core Capacitor',
      type: 'passive',
      description: 'Alternates modes every 10 typed words: Steam Mode grants +30 Armor and knockback; Neon Mode grants +25% Typing Damage and +15% WPM burst.',
      effectDetail: 'Carriage return bell triggers an automatic Dual-Stance shockwave dealing 200 kinetic damage.',
      cooldownOrCharge: 'Stance switch every 10 words',
      iconName: 'Repeat',
    },
    ultimate: {
      name: 'Matrix Meltdown Inversion',
      type: 'ultimate',
      description: 'Combines pressurized steam boiler discharge with particle beam acceleration, creating a devastating cataclysmic beam storm across the entire arena screen.',
      effectDetail: 'Fires dual-beam barrage dealing 1200 total damage divided over 4 seconds, clears all player debuffs.',
      cooldownOrCharge: '100% Overdrive Meter',
      iconName: 'Radioactive',
    },
    specialPunctuationBonus: {
      symbol: '&',
      effect: 'Flux Conductor: Chains 80% damage to all nearby adjacent enemies or adds +20 Overdrive charge.',
    },
    soundPreset: 'heavy_thock',
  },
};
