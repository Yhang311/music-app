
import React from 'react';
import { Song } from '../types';

interface MiniPlayerProps {
  song: Song;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onClick: () => void;
  hasPlayUrl?: boolean;
}

const MiniPlayer: React.FC<MiniPlayerProps> = ({ song, isPlaying, onTogglePlay, onClick, hasPlayUrl = true }) => {
  return (
    <div
      className="bg-white/95 dark:bg-[#2c2c2e]/95 backdrop-blur-2xl rounded-2xl flex items-center p-2.5 shadow-2xl border border-gray-200/20 dark:border-white/5 cursor-pointer transform transition-transform active:scale-[0.98]"
      onClick={onClick}
    >
      <img src={song.coverUrl} alt="Now Playing" className="w-10 h-10 rounded-md object-cover shadow-sm" />
      <div className="flex-1 ml-3 mr-2 overflow-hidden">
        <span className="text-[15px] font-medium block truncate">{song.title}</span>
        <span className={`text-[12px] block truncate ${!hasPlayUrl ? 'text-orange-500' : 'text-gray-500 dark:text-gray-400'}`}>
          {!hasPlayUrl ? '无法播放' : (isPlaying ? '正在播放' : '暂停播放')}
        </span>
      </div>
      <div className="flex items-center gap-5 px-2" onClick={(e) => e.stopPropagation()}>
        <button
          className={`active:opacity-50 transition-opacity ${!hasPlayUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={hasPlayUrl ? onTogglePlay : undefined}
          disabled={!hasPlayUrl}
        >
          <span className="material-symbols-outlined text-[32px] font-variation-fill">
            {!hasPlayUrl ? 'warning' : (isPlaying ? 'pause' : 'play_arrow')}
          </span>
        </button>
        <button className="active:opacity-50 transition-opacity">
          <span className="material-symbols-outlined text-[32px] font-variation-fill">skip_next</span>
        </button>
      </div>
      <style>{`
        .font-variation-fill {
          font-variation-settings: 'FILL' 1;
        }
      `}</style>
    </div>
  );
};

export default MiniPlayer;
