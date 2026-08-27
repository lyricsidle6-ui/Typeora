import { GDDSection, PunctuationEffect } from '../types/gdd';

export const GDD_PUNCTUATION_EFFECTS: PunctuationEffect[] = [
  {
    char: '!',
    name: 'Exclamation: Critical Impact',
    effectDescription: 'Triggers a concussive shockwave dealing 200% Critical Damage and interrupting enemy casting.',
    combatImpact: 'Burst DPS & Spell Disruption',
    color: '#ef4444',
  },
  {
    char: '@',
    name: 'At-Symbol: Aegis Ward',
    effectDescription: 'Projects a localized energy shield absorbing up to 400 incoming damage for 4 seconds.',
    combatImpact: 'Defensive Barrier & Damage Mitigation',
    color: '#3b82f6',
  },
  {
    char: '#',
    name: 'Octothorpe: Armor Pierce Grid',
    effectDescription: 'Fires an armor-shredding shrapnel burst that ignores 100% of opponent armor for 3 seconds.',
    combatImpact: 'Tank Buster & Plating Dissolution',
    color: '#f59e0b',
  },
  {
    char: '$',
    name: 'Dollar: Overdrive Siphon',
    effectDescription: 'Steals 15% Overdrive Ultimate charge directly from the opponent’s gauge.',
    combatImpact: 'Ultimate Acceleration & Resource Control',
    color: '#10b981',
  },
  {
    char: '&',
    name: 'Ampersand: Chain Voltage',
    effectDescription: 'Arcs kinetic electricity to up to 3 adjacent targets in Battle Royale or Raid modes.',
    combatImpact: 'Multi-Target AoE & Combo Stacking',
    color: '#8b5cf6',
  },
  {
    char: '?',
    name: 'Question: Mind Scramble',
    effectDescription: 'Scrambles the letters of the target’s next upcoming word prompt for 2.5 seconds.',
    combatImpact: 'Crowd Control & Queue Disruption',
    color: '#ec4899',
  },
];

export const GDD_SECTIONS: GDDSection[] = [
  {
    id: 'executive_summary',
    title: '1. Executive Summary & Vision',
    category: 'Overview',
    icon: 'Scroll',
    summary: 'High-concept overview, game identity, aesthetic pillars, target demographic, and core gameplay loop.',
    contentMarkdown: `
# 1. Executive Summary & High Concept

### 1.1 Game Title
**Type Clash: Battle of the Keys**

### 1.2 Genre & Platform
* **Primary Genre:** Real-Time Multiplayer Typing Combat / Arcade Fighter
* **Sub-Genres:** Action-Typing, Competitive Hero Battler, Co-Op Boss Raid
* **Target Platforms:** iOS, Android (Mobile Native), with cross-play Web & PC companion clients
* **Business Model:** Free-to-Play with strictly non-pay-to-win cosmetic monetization (Keycaps, Custom Clack Audio Profiles, Platen Skins, Ink Ribbon Shaders, Battle Pass).

---

### 1.3 High Concept & Elevator Pitch
*"Street Fighter meets MonkeyType inside a retro-futuristic steampunk/cyberpunk arena."*

In the dystopian metropolis of **Neo-Alexandria**, ancient mechanical scribes have achieved consciousness through illegal cybernetic bio-drives. Players collect, upgrade, and pilot sentient **Combat Typewriters**—each boasting custom brass gears, glowing cathode tubes, and unique combat passives. By typing combat phrases at breakneck WPM with pinpoint accuracy, players unleash kinetic slugs, laser glyphs, and steam explosions to dethrone rival scribes in real-time online arenas.

---

### 1.4 Core Aesthetic Pillars
* **Steampunk Brass & Industrial Pistons:** Heavy cast-iron chassis, ticking escapement gears, pressurized steam vents, vintage bell chimes.
* **Cyberpunk Neon & Laser Ribbons:** Glowing cyan/magenta CRT phosphor terminals, optical-switch laser beams, holographic typing projections.
* **Sentient Machine Soul:** Typewriters with expressive glowing ocular tubes, reactive keybar movements, and mechanical emotional feedback.

---

### 1.5 The Core Game Loop
1. **Prepare & Select Class:** Choose between Mechanical Heavy, Neon Speedster, Arcane Quill, or Cyber-Steampunk Hybrid.
2. **Enter Match Queue:** 1v1 Ranked Duel, 4-Player Battle Royale, or Co-Op Boss Raid.
3. **Execute Real-Time Typing Combat:**
   * Rapidly type appearing words to launch basic projectile strikes.
   * Hit special punctuation (!, @, #, $, &) for tactical shields, crits, or debuffs.
   * Maintain streaks to build the Overdrive Meter and unleash game-changing Ultimates.
4. **Win & Earn Scriptorium Points:** Unlock rare switch sound profiles, mechanical keycaps, and seasonal badges.
    `,
  },

  {
    id: 'combat_mechanics',
    title: '2. Combat System & Math Formulas',
    category: 'Core Combat',
    icon: 'Swords',
    summary: 'Damage calculation formulas, WPM scaling, accuracy penalties, streak combo multipliers, and punctuation engine.',
    contentMarkdown: `
# 2. Combat System & Mathematical Design

### 2.1 The Master Damage Formula
Every completed combat word calculates damage dynamically based on real-time typing metrics:

$$\\text{Total Damage} = \\text{Base Word Power} \\times \\left(1 + \\frac{\\text{WPM}}{100}\\right) \\times \\left(\\frac{\\text{Accuracy}}{100}\\right)^{1.5} \\times \\text{Streak Multiplier} \\times \\text{Crit Mod}$$

Where:
* **Base Word Power ($B_w$):** Depends on word length and letter complexity (e.g., *'steam'* = 50 dmg, *'escapement'* = 110 dmg).
* **WPM Scaling:** Direct velocity multiplier. A 120 WPM typist delivers a **$2.2\\times$** speed bonus over a 20 WPM typist.
* **Accuracy Penalty:** Steep power curve ($Acc^{1.5}$). A 100% accurate player gets full 1.0x value; dropping to 80% accuracy reduces damage to $0.71\\times$, punishing reckless mashers.
* **Streak Multiplier ($M_s$):**
  * 1–4 Words: $1.0\\times$
  * 5–9 Words (Warm): $1.15\\times$
  * 10–19 Words (Blazing): $1.35\\times$
  * 20–29 Words (Hyper-Clack): $1.60\\times$
  * 30+ Words (Overdrive Trance): $2.00\\times$ + Golden Trail VFX
* **Crit Modifier:** Base $1.5\\times$ to $2.5\\times$ when hitting Exclamation Marks or triggered by Speedster passives.

---

### 2.2 Typing Jam & Heat Dissipation Engine
* **The Jam Threshold:** Making 3 consecutive typos without backspacing causes **Typebar Jamming**.
* **Jam Penalty:** The typewriter locks up for 1.8 seconds, disabling all attacks and leaking steam.
* **Tactile Jam Clearing:** Players must either swipe down forcefully on mobile or hit the physical [Spacebar + Return] carriage lever to vent steam and unjam the typebars.
* **Heat Gauge:** Consistent typing above 90 WPM fills the internal Steam Boiler. Reaching 100% triggers a **5-second Supercharged State** (+25% attack speed, immune to minor debuffs).

---

### 2.3 Special Punctuation Mark Combat Engine
Punctuation marks are not mere filler—they are tactical combat spells woven into regular combat words:
* **\`!\` (Exclamation Point):** Concussive Blast. Guaranteed 200% Critical Damage; interrupts opponent casting.
* **\`@\` (At-Symbol):** Aegis Shield. Summons an energy bubble absorbing 400 damage.
* **\`#\` (Octothorpe / Hash):** Armor Penetrator. Tears through heavy iron armor and shreds active barriers.
* **\`$\` (Dollar Sign):** Overdrive Siphon. Steals 15% Ultimate charge from the enemy gauge.
* **\`&\` (Ampersand):** Chain Spark. Arcs kinetic damage to secondary opponents in Battle Royale/Raid modes.
* **\`?\` (Question Mark):** Cipher Fog. Scrambles opponent word queue for 2.5 seconds.
    `,
  },

  {
    id: 'game_modes',
    title: '3. Multiplayer Game Modes',
    category: 'Game Modes',
    icon: 'Flame',
    summary: '1v1 Ranked Duels, 4-Player Battle Royale ("Text Collapse"), and 4-Player Co-op Boss Raids ("Lexicon Titans").',
    contentMarkdown: `
# 3. Multiplayer Game Modes & Rule Sets

### 3.1 1v1 Ranked Duels ("Key-to-Key Showdown")
* **Format:** Best-of-3 rounds, 60 seconds per round.
* **Objective:** Deplete the rival Typewriter’s HP bar to zero or hold higher HP when time expires.
* **Sudden Death ("Overheat Overdrive"):** If time expires with equal HP, an explosive 15-second lightning round begins where words deal $300\\%$ damage and WPM speed limit is doubled.
* **Rank Tiers:** Bronze Clacker $\\rightarrow$ Silver Typesmith $\\rightarrow$ Gold Mechanist $\\rightarrow$ Platinum Calligrapher $\\rightarrow$ Diamond Scriptor $\\rightarrow$ Celestial Grandmaster.

---

### 3.2 4-Player Battle Royale ("Text Collapse")
* **Format:** 4 pilots enter a circular steampunk arena divided into 4 directional quadrants (North, South, East, West).
* **Collapsing Text Arena ("The Ink Flood"):** Every 20 seconds, the outer ring of the parchment arena burns away with digital flame. Players must maintain a minimum typing pace (e.g., >45 WPM) to stay ahead of the encroaching zone; lagging causes continuous damage per second.
* **Target Switching:** Players can tap on any rival typewriter icon to lock on and direct their typed projectile barrage.
* **Air-Drop Words ("Golden Lexicon"):** Rare glowing golden words spawn periodically on screen. The first player to successfully type the golden phrase earns a global airstrike or team shield!

---

### 3.3 Co-op Boss Raids ("The Great Lexicon Titans")
* **Format:** 3 to 4 players team up in real-time against titanic mythological-steampunk raid bosses.
* **Featured Boss: The Chrono-Censor Kraken:**
  * **Phase 1 (Tentacle Barrage):** Individual tentacles target specific players with single-word projectile streams.
  * **Phase 2 (Apocryphal Cipher):** The Kraken charges an apocalyptic ink tidal wave. All 4 players must synchronously type matching lines of a four-part ancient manifesto within 8 seconds to stagger the boss.
  * **Phase 3 (Enrage State):** Boss gains high armor; the team must rotate typing debuffs (# Armor Shred and @ Shield) to survive the final DPS burn phase.
* **Stagger Window:** When the team types 25 consecutive mistake-free words, the Titan is Staggered for 6 seconds, taking $200\\%$ bonus damage from all players.
    `,
  },

  {
    id: 'typewriter_roster',
    title: '4. Sentient Typewriter Roster',
    category: 'Typewriter Roster',
    icon: 'Cpu',
    summary: 'Detailed design specifications for all 4 signature playable Typewriter classes, stats, passives, and ultimates.',
    contentMarkdown: `
# 4. Sentient Typewriter Roster (4 Signature Classes)

### 4.1 Ironclad Remington IX ("The Mechanical Heavy")
* **Archetype:** Tank / Sustained Kinetic Juggernaut
* **Base Stats:** 2,400 HP | 35 Base Armor | 1.5x Crit Multiplier | 1.0x Overdrive Rate
* **Passive — Brass Flywheel Plating:**
  * Incoming damage is reduced by $1.5\\%$ per word streak (up to $30\\%$ total armor reduction).
  * Leaks steam upon receiving crits, reflecting $15\\%$ kinetic recoil back to attacker.
* **Ultimate — Steam Hammer Overdrive:**
  * Smashes the platen down with hydraulic force. For 6 seconds, all typed words launch explosive AoE shockwaves and typebars cannot jam.
* **Signature Punctuation:** \`#\` (Armor Shatter & Shield Obliteration).

---

### 4.2 Cyber-Clicker 2099 ("The Neon Speedster")
* **Archetype:** High WPM Assassin / Critical Burst Sniper
* **Base Stats:** 1,600 HP | 10 Base Armor | 2.2x Crit Multiplier | 1.4x Overdrive Rate
* **Passive — Overclocked Opto-Diode:**
  * Typing above 75 WPM grants scaling critical hit rate (+1% crit per 2 WPM above 75).
  * At 100+ WPM, typed words leave neon mirror trails that strike a second time for $40\\%$ bonus damage.
* **Ultimate — Hyper-Threaded Strobe Matrix:**
  * Transitions into Sub-Atomic Laser mode for 5 seconds. Each individual keystroke fires a 800-RPM photon laser bolt without waiting for word completion!
* **Signature Punctuation:** \`!\` (250% Critical Strike & 1.2s Target Blind).

---

### 4.3 Grimoire Scribe 3000 ("The Arcane Quill")
* **Archetype:** Control / Lifesteal / Cipher Debuffer
* **Base Stats:** 1,850 HP | 18 Base Armor | 1.8x Crit Multiplier | 1.15x Overdrive Rate
* **Passive — Glyph of Transmutation:**
  * Typing punctuation marks (@, $, &, ?) generates hovering runic sigils that siphon $20\\%$ of all dealt damage back into player HP or energy shields.
* **Ultimate — Curse of the Tower of Babel:**
  * Inflicts an ancient linguistic hex on the rival scribe for 4.5 seconds. Reverses and scrambles their incoming word prompt queue while draining 150 HP/second.
* **Signature Punctuation:** \`@\` (Aegis Ward & Projectile Reflection).

---

### 4.4 Omni-Platen Hybrid-Z ("The Cyber-Steampunk Hybrid")
* **Archetype:** Stance Switcher / Tactical Flex
* **Base Stats:** 2,000 HP | 25 Base Armor | 1.75x Crit Multiplier | 1.2x Overdrive Rate
* **Passive — Dual-Core Capacitor (Stance Switch):**
  * Alternates modes every 10 completed words:
    * *Steam Stance:* +30 Armor and knockback pulse on carriage return.
    * *Neon Stance:* +25% Typing Damage and +15% WPM burst speed.
* **Ultimate — Matrix Meltdown Inversion:**
  * Combines superheated steam vents with plasma particle acceleration, firing a catastrophic twin-beam laser storm for 1,200 total damage over 4 seconds.
* **Signature Punctuation:** \`&\` (Chain Voltage & +20 Overdrive Charge).
    `,
  },

  {
    id: 'mobile_controls',
    title: '5. Mobile Ergonomics & Controls',
    category: 'Mobile Ergonomics',
    icon: 'Smartphone',
    summary: 'Split thumb keyboards, Bluetooth physical keyboard auto-detection, gesture combat layer, and tactile feedback.',
    contentMarkdown: `
# 5. Mobile Controls & Ergonomic UI Spec

### 5.1 Dynamic Viewport Architecture (Mobile First)
* **Upper Stage (45% Height):** Arena Combat View showing animated fighting typewriters, particle projectiles, floating damage numbers, HP bars, and Overdrive meters.
* **Middle HUD (20% Height):** High-Contrast Combat Word Queue, showing the current target word with completed letters colored emerald/cyan and remaining letters styled in luminous typography.
* **Lower Control Bay (35% Height):** Custom virtual typing engine with multiple ergonomic modes.

---

### 5.2 Three Customizable Virtual Keyboard Layouts
1. **Ergonomic Split Thumb Layout:**
   * Keys are angled and grouped to the bottom-left and bottom-right edges of the screen, perfectly tailored for landscape two-thumb typing on smartphones and tablets.
2. **Compact Floating Dock:**
   * Traditional QWERTY mobile layout with enlarged touch targets (>48px target hitboxes) and customizable key spacing.
3. **Punctuation Quick-Wheel:**
   * Dedicated radial touch buttons for instant triggering of \`!\`, \`@\`, \`#\`, \`$\`, \`&\`, and \`?\` without needing secondary shift menus.

---

### 5.3 Physical Bluetooth / USB-C Keyboard Auto-Detection
* When a hardware keyboard is paired via Bluetooth or USB-C:
  * The virtual on-screen keyboard automatically dissolves with a smooth slide-down animation.
  * The Arena Combat Stage expands to fill **75% of the viewport**, offering an immersive esports combat presentation.
  * Latency compensation reduces input polling delay to **<4ms** for competitive keyboard enthusiasts.

---

### 5.4 Mobile Touch Gestures & Action Hotkeys
* **Swipe Left / Right:** Quick Dodge. Evades telegraphed heavy boss projectiles or sniper strikes.
* **Swipe Up:** Emergency Carriage Return. Instantly clears heat gauge or activates active shield buff.
* **Swipe Down:** Unjam Lever. Clears jammed typebars when consecutive typos occur.
* **Double Tap Overdrive Orb:** Triggers the Typewriter’s Ultimate ability with full-screen cinematic VFX.
    `,
  },

  {
    id: 'progression_monetization',
    title: '6. Progression & Non-P2W Monetization',
    category: 'Economy & Live Ops',
    icon: 'Sparkles',
    summary: 'Leveling system, mechanical keycap sounds, ink ribbon shaders, platen skins, and seasonal Battle Pass.',
    contentMarkdown: `
# 6. Progression & Non-Pay-To-Win Economy

### 6.1 Strictly Fair Monetization Manifesto
* **No Pay-To-Win:** Zero statistical advantages, damage buffs, or typing speed boosters can be purchased with real currency.
* **Skill-First Gameplay:** Every victory is 100% determined by typing speed, accuracy, tactical punctuation usage, and skill cooldown management.

---

### 6.2 Cosmetic Customization Slots
1. **Mechanical Keycap Sound Profiles (The Sound Lab):**
   * *Vintage 1930s Cast Iron Clack* (Heavy, resonant metallic strikes)
   * *Cherry MX Blue Clicky* (Crisp, sharp high-frequency snap)
   * *Gateron Oil King Lubed "Thock"* (Deep, muted wooden bass sound)
   * *Cyber-Plasma Laser Blip* (Futuristic synth chirp with frequency rise)
   * *Clockwork Brass Chime* (Delicate gear ticks and music box bells)
2. **Ink Ribbon VFX & Shaders:**
   * *Molten Magma Ink:* Leaves burning fiery residue on typed letters.
   * *Bioluminescent Cyber-Glow:* Liquid cyan phosphor drip.
   * *Void Nebula:* Purple starry cosmic smoke trails.
   * *Golden Scriptorium Leaf:* Royal gilded shimmer.
3. **Sentient Chassis Skins:**
   * 1920s Art Deco Royal Gold
   * Neo-Tokyo Cyber-Strobe Carbon Fiber
   * Haunted Victorian Eldritch Brass
   * Retro 1980s Terminal Beige & Green CRT Glass
4. **Carriage Return Bell Jingles:** Custom audio chimes played upon completing phrases or streaks.

---

### 6.3 The Scriptorium Seasonal Battle Pass
* **100 Tiers of Free & Premium Tracks:**
  * Free Track: Basic keycap colors, title badges, and in-game crafting ribbons.
  * Premium Track: Mythic Chassis Skins, custom font typography shaders, full acoustic switch sound libraries, and animated player victory podiums.
* **Typing Mastery Quests:**
  * *"Achieve 90 WPM with 98% Accuracy across 10 Duel matches"*
  * *"Defuse 25 Boss Telegraphs using Exclamation Point Crits"*
  * *"Win a Battle Royale match without jamming once"*.
    `,
  },
];
