import { BookOpen, Crown, Sword, Users, Image as ImageIcon } from 'lucide-react';
import React from 'react';

export type TabId = 'worldview' | 'taeyul' | 'heeryang' | 'family' | 'gallery';

interface NavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'worldview', label: '세계관', icon: BookOpen },
    { id: 'taeyul', label: '태율', icon: Crown },
    { id: 'heeryang', label: '희량', icon: Sword },
    { id: 'family', label: '가문원', icon: Users },
    { id: 'gallery', label: '수록화', icon: ImageIcon },
  ];

  return (
    <nav className="shrink-0 h-16 sm:h-20 bg-black border-t border-yellow-900/50 flex pb-[env(safe-area-inset-bottom)] z-50 relative">
      {tabs.map((tab, idx) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id as TabId)}
            className={`flex-1 flex flex-col items-center justify-center space-y-1 transition-all ${idx > 0 ? 'border-l border-yellow-900/20' : ''} ${
              isActive ? 'bg-gold text-ink' : 'text-[#E5E5E5]/50 hover:text-[#E5E5E5]/80'
            }`}
          >
            <Icon
              size={18}
              className={isActive ? 'text-ink' : ''}
            />
            <span
              className={`text-[10px] font-bold tracking-widest`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
