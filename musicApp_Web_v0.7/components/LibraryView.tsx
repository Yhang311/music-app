
import React from 'react';
import { Song } from '../types';

interface LibraryViewProps {
  recentlyPlayed: Song[];
  onPlaySong: (song: Song) => void;
  currentSongId: string;
}

const LibraryView: React.FC<LibraryViewProps> = ({ recentlyPlayed, onPlaySong, currentSongId }) => {
  return (
    <div className="flex flex-col h-full animate-fade-in">
      <header className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 ios-blur pt-14 px-5 pb-3">
        <h1 className="text-[34px] font-bold tracking-tight mb-4">资料库</h1>
      </header>

      <main className="px-5 mt-6">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[22px] font-bold tracking-tight">最近播放</h2>
            <button className="text-ios-blue text-[15px]">查看全部</button>
          </div>

          {recentlyPlayed.length > 0 ? (
            <div className="space-y-1">
              {recentlyPlayed.map((song) => (
                <div 
                  key={`recent-${song.id}`}
                  onClick={() => onPlaySong(song)}
                  className={`flex items-center gap-4 py-2 border-b border-gray-100 dark:border-gray-800 active:bg-gray-50 dark:active:bg-white/5 transition-colors cursor-pointer rounded-lg px-2 -mx-2 ${currentSongId === song.id ? 'bg-ios-blue/5' : ''}`}
                >
                  <div className="relative w-[54px] h-[54px] flex-shrink-0">
                    <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover rounded-[6px] shadow-sm" />
                    {currentSongId === song.id && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-[6px]">
                        <span className="material-symbols-outlined text-white text-[24px] animate-pulse">equalizer</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-[17px] font-semibold truncate leading-tight ${currentSongId === song.id ? 'text-ios-blue' : ''}`}>
                      {song.title}
                    </h4>
                    <p className="text-[15px] text-gray-400 truncate mt-0.5">{song.artist}</p>
                  </div>
                  <button className="p-2 text-gray-400">
                    <span className="material-symbols-outlined text-[22px]">chevron_right</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-center px-8 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-2xl">
              <span className="material-symbols-outlined text-[48px] text-gray-200 mb-2">history</span>
              <p className="text-gray-400 text-[15px]">暂无最近播放记录</p>
              <p className="text-gray-300 text-[13px] mt-1">播放一些歌曲后，它们会出现在这里</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default LibraryView;
