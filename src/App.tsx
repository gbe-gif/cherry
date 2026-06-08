/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navigation, TabId } from './components/Navigation';
import { WorldviewTab } from './components/WorldviewTab';
import { TaeyulTab } from './components/TaeyulTab';
import { HeeryangTab } from './components/HeeryangTab';
import { FamilyTab } from './components/FamilyTab';
import { GalleryTab } from './components/GalleryTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('worldview');

  return (
    <div className="h-[100dvh] flex flex-col bg-ink text-[#E5E5E5] font-serif overflow-hidden selection:bg-cherry/30">
      <header className="w-full shrink-0 h-16 border-b border-yellow-800/30 flex items-center justify-between px-6 bg-black/40 z-10">
        <div className="flex flex-col">
          <span className="text-[10px] sm:text-xs tracking-widest text-gold opacity-70">17-18th ORIENTAL FANTASY</span>
          <h1 className="text-lg sm:text-xl font-bold tracking-tighter">창활태허 <span className="text-gold">蒼闊太虛</span></h1>
        </div>
        <div className="flex items-center space-x-3">
          <div className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-600"></div>
          <span className="text-[10px] sm:text-sm italic opacity-60">Bihyu Chronicle v1.0</span>
        </div>
      </header>

      <main className="flex-1 w-full overflow-y-auto relative">
        {activeTab === 'worldview' && <WorldviewTab />}
        {activeTab === 'taeyul' && <TaeyulTab />}
        {activeTab === 'heeryang' && <HeeryangTab />}
        {activeTab === 'family' && <FamilyTab />}
        {activeTab === 'gallery' && <GalleryTab />}
      </main>

      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

