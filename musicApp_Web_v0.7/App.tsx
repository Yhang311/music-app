
import React, { useState, useCallback } from 'react';
import { Song, ViewState } from './types';
import { MOCK_SONGS } from './constants';
import SearchView from './components/SearchView';
import LibraryView from './components/LibraryView';
import NowPlaying from './components/NowPlaying';
import MiniPlayer from './components/MiniPlayer';
import TabBar from './components/TabBar';
import { useAudioPlayer } from './hooks/useAudioPlayer';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('search');
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const [recentlyPlayed, setRecentlyPlayed] = useState<Song[]>(MOCK_SONGS.slice(0, 3));

  // 使用真实音频播放器
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    playSong,
    togglePlay,
    seek,
    hasPlayUrl,
  } = useAudioPlayer();

  // 播放歌曲并添加到最近播放
  const handlePlaySong = useCallback((song: Song) => {
    playSong(song);

    // Add to recently played
    setRecentlyPlayed(prev => {
      const filtered = prev.filter(s => s.id !== song.id);
      return [song, ...filtered].slice(0, 10); // Keep last 10
    });
  }, [playSong]);

  return (
    <div className="max-w-md mx-auto h-screen relative bg-white dark:bg-black overflow-hidden flex flex-col font-display">
      {/* Main View Area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {currentView === 'search' && (
          <SearchView
            onPlaySong={handlePlaySong}
            currentSongId={currentSong?.id || ''}
          />
        )}
        {currentView === 'library' && (
          <LibraryView
            recentlyPlayed={recentlyPlayed}
            onPlaySong={handlePlaySong}
            currentSongId={currentSong?.id || ''}
          />
        )}
        {/* Spacer for bottom player/nav */}
        <div className="h-40"></div>
      </div>

      {/* Floating Mini Player & Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 max-w-md mx-auto pointer-events-none">
        {currentSong && (
          <div className="px-4 pb-2 pointer-events-auto">
            <MiniPlayer
              song={currentSong}
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              onClick={() => setShowFullPlayer(true)}
              hasPlayUrl={hasPlayUrl}
            />
          </div>
        )}
        <div className="pointer-events-auto">
          <TabBar activeTab={currentView} onTabChange={setCurrentView} />
        </div>
      </div>

      {/* Full Player Overlay */}
      {showFullPlayer && currentSong && (
        <NowPlaying
          song={currentSong}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={togglePlay}
          onClose={() => setShowFullPlayer(false)}
          onSeek={seek}
          hasPlayUrl={hasPlayUrl}
        />
      )}
    </div>
  );
};

export default App;
