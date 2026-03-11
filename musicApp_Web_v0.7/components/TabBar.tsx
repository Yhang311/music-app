
import React from 'react';
import { ViewState } from '../types';

interface TabBarProps {
  activeTab: ViewState;
  onTabChange: (tab: ViewState) => void;
}

const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: ViewState, icon: string, label: string }[] = [
    { id: 'library', icon: 'library_music', label: '资料库' },
    { id: 'search', icon: 'search', label: '搜索' },
  ];

  return (
    <nav className="bg-white/80 dark:bg-black/80 backdrop-blur-2xl border-t border-gray-200 dark:border-gray-800 pt-2 pb-8 flex justify-around">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center gap-0.5 transition-colors ${activeTab === tab.id ? 'text-primary' : 'text-gray-400'}`}
        >
          <span className={`material-symbols-outlined text-[26px] ${activeTab === tab.id ? 'font-variation-fill' : ''}`}>
            {tab.icon}
          </span>
          <span className="text-[10px] font-medium">{tab.label}</span>
        </button>
      ))}
      <style>{`
        .font-variation-fill {
          font-variation-settings: 'FILL' 1;
        }
      `}</style>
    </nav>
  );
};

export default TabBar;
