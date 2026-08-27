/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar, NavTab } from './components/Navbar';
import { GDDViewer } from './components/GDDViewer';
import { CombatArena } from './components/CombatArena/CombatArena';
import { ClassArmory } from './components/ClassArmory';
import { MobileWireframe } from './components/MobileWireframe';
import { ProgressionViewer } from './components/ProgressionViewer';
import { BalanceCalculator } from './components/BalanceCalculator';
import { AndroidInstallerModal } from './components/AndroidInstallerModal';
import { TypewriterClassId } from './types/gdd';
import { soundManager } from './services/audioEngine';
import { Flame, Sparkles, Swords, BookOpen, Smartphone } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('gdd');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [soundTheme, setSoundTheme] = useState<'mechanical' | 'cyber' | 'steampunk' | 'arcane'>('mechanical');
  const [selectedClassForCombat, setSelectedClassForCombat] = useState<TypewriterClassId>('neon_speedster');
  const [isAndroidModalOpen, setIsAndroidModalOpen] = useState<boolean>(false);

  const handleSelectClassAndFight = (classId: TypewriterClassId) => {
    setSelectedClassForCombat(classId);
    setActiveTab('combat');
    soundManager.playCarriageBell();
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950 flex flex-col justify-between">
      
      <div>
        {/* Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
          soundTheme={soundTheme}
          setSoundTheme={setSoundTheme}
          onOpenAndroidModal={() => setIsAndroidModalOpen(true)}
        />

        {/* Dynamic Main View */}
        <main className="transition-all duration-200">
          {activeTab === 'gdd' && (
            <GDDViewer
              onGoToCombat={() => {
                setActiveTab('combat');
                soundManager.playCarriageBell();
              }}
              onGoToArmory={() => {
                setActiveTab('armory');
                soundManager.playKeyStroke('a');
              }}
              onOpenAndroidModal={() => setIsAndroidModalOpen(true)}
            />
          )}

          {activeTab === 'combat' && (
            <CombatArena
              initialClassId={selectedClassForCombat}
              onGoToArmory={() => {
                setActiveTab('armory');
                soundManager.playKeyStroke('a');
              }}
            />
          )}

          {activeTab === 'armory' && (
            <ClassArmory onSelectClassForCombat={handleSelectClassAndFight} />
          )}

          {activeTab === 'mobile_ui' && (
            <MobileWireframe onOpenAndroidModal={() => setIsAndroidModalOpen(true)} />
          )}

          {activeTab === 'progression' && (
            <ProgressionViewer />
          )}

          {activeTab === 'balance' && (
            <BalanceCalculator />
          )}
        </main>
      </div>

      {/* Android Installation Modal */}
      <AndroidInstallerModal
        isOpen={isAndroidModalOpen}
        onClose={() => setIsAndroidModalOpen(false)}
      />

      {/* Global Steampunk / Cyberpunk Footer */}
      <footer className="border-t border-stone-800/80 bg-stone-950/90 py-6 mt-12 text-stone-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Flame className="w-4 h-4 text-amber-500" />
            <span className="text-stone-300 font-bold">TYPE CLASH: Battle of the Keys</span>
            <span>•</span>
            <span>Game Design Document v2.4</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => {
                setActiveTab('gdd');
                soundManager.playKeyStroke('1');
              }}
              className="hover:text-amber-400 transition-colors"
            >
              GDD Specifications
            </button>
            <button
              onClick={() => {
                setActiveTab('combat');
                soundManager.playCarriageBell();
              }}
              className="hover:text-amber-400 transition-colors"
            >
              Live Combat Arena
            </button>
            <button
              onClick={() => {
                setActiveTab('balance');
                soundManager.playKeyStroke('2');
              }}
              className="hover:text-amber-400 transition-colors"
            >
              DPS Sandbox
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
