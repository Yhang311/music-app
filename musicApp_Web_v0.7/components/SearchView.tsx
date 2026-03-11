
import React, { useState, useEffect } from 'react';
import { Song } from '../types';
import { MOCK_SONGS } from '../constants';
import { searchSongs } from '../services/musicApi';

interface SearchViewProps {
  onPlaySong: (song: Song) => void;
  currentSongId: string;
}

const SearchView: React.FC<SearchViewProps> = ({ onPlaySong, currentSongId }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Song[]>(MOCK_SONGS);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // 搜索函数
  const performSearch = async (keyword: string) => {
    if (!keyword.trim()) {
      setResults(MOCK_SONGS);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const songs = await searchSongs(keyword, 20);
      setResults(songs);
    } catch (error) {
      console.error('搜索失败:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  // 实时搜索（带防抖）
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleClear = () => {
    setQuery('');
    setResults(MOCK_SONGS);
    setHasSearched(false);
  };

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <header className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 ios-blur pt-14 px-5 pb-3">
        <h1 className="text-[34px] font-bold tracking-tight mb-4">搜索</h1>
        <div className="flex items-center gap-3">
          <div className="flex-1 relative group">
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">
              search
            </span>
            <input
              className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-xl py-2 pl-9 pr-4 text-[17px] focus:ring-0 focus:outline-none placeholder-gray-400 transition-all"
              type="text"
              placeholder="歌曲、艺人、专辑"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button
            className="text-ios-blue font-normal text-[17px] active:opacity-50"
            onClick={handleClear}
          >
            取消
          </button>
        </div>
      </header>

      <main className="px-5 mt-6">
        <h2 className="text-[20px] font-bold mb-4 tracking-tight">
          {hasSearched ? '搜索结果' : '热门歌曲'}
        </h2>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <div className="w-8 h-8 border-2 border-ios-blue border-t-transparent rounded-full animate-spin mb-3"></div>
            <p>搜索中...</p>
          </div>
        ) : (
          <div className="space-y-1">
            {results.map(song => (
              <div
                key={song.id}
                onClick={() => onPlaySong(song)}
                className={`flex items-center gap-4 py-2 border-b border-gray-100 dark:border-gray-800 active:bg-gray-50 dark:active:bg-white/5 transition-colors cursor-pointer rounded-lg px-2 -mx-2 ${currentSongId === song.id ? 'bg-ios-blue/5' : ''}`}
              >
                <div className="relative w-[54px] h-[54px] flex-shrink-0">
                  <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover rounded-[6px] shadow-sm" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-[17px] font-semibold truncate leading-tight ${currentSongId === song.id ? 'text-ios-blue' : ''}`}>
                    {song.title}
                  </h4>
                  <p className="text-[15px] text-gray-400 truncate mt-0.5">{song.artist}</p>
                </div>
                <button className="p-2 text-gray-400">
                  <span className="material-symbols-outlined text-[22px]">more_horiz</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {!isLoading && results.length === 0 && hasSearched && (
          <div className="text-center py-20 text-gray-500">
            没有找到与 "{query}" 相关的歌曲
          </div>
        )}
      </main>
    </div>
  );
};

export default SearchView;
