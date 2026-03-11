
import React, { useMemo } from 'react';
import { Song } from '../types';
import { APP_BG_IMAGE } from '../constants';

interface NowPlayingProps {
  song: Song;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onClose: () => void;
  onSeek: (time: number) => void;
  hasPlayUrl?: boolean;
}

const NowPlaying: React.FC<NowPlayingProps> = ({
  song,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onClose,
  onSeek,
  hasPlayUrl = true
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const songDuration = duration > 0 ? duration : song.duration;
  const progress = (currentTime / songDuration) * 100;
  const remainingTime = songDuration - currentTime;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex flex-col bg-black text-white animate-slide-up">
      {/* Immersive Blurred Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 blur-3xl opacity-60 transition-all duration-700"
          style={{ backgroundImage: `url('${song.coverUrl || APP_BG_IMAGE}')` }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <main className="relative z-10 flex flex-col h-full max-w-md mx-auto px-8 pt-4 pb-12 select-none">
        {/* Header indicator */}
        <div className="flex justify-center mb-10 cursor-pointer" onClick={onClose}>
          <div className="w-9 h-1 bg-white/20 rounded-full hover:bg-white/40 transition-colors"></div>
        </div>

        {/* Album Art Section */}
        <div className="flex-grow flex flex-col justify-center items-center">
          <div className="relative w-full aspect-square group">
            <img
              alt="Album Cover"
              className="w-full h-full object-cover rounded-2xl album-art-shadow border border-white/10"
              src={song.coverUrl}
            />
            {!hasPlayUrl && (
              <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <span className="material-symbols-outlined text-6xl text-orange-500 mb-2">warning</span>
                  <p className="text-white/80 text-sm font-medium">该歌曲暂无播放源</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="mt-12 mb-8">
          <div className="flex justify-between items-end">
            <div className="flex flex-col gap-1 w-full overflow-hidden">
              <h1 className="text-2xl font-bold tracking-tight text-white truncate">
                {song.title}
              </h1>
              <p className="text-lg font-medium text-white/60 truncate">
                {song.artist} — {song.album}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mb-10 group">
          <div
            className={`relative w-full h-1.5 bg-white/20 rounded-full mb-3 ${hasPlayUrl ? 'cursor-pointer' : 'cursor-not-allowed'}`}
            onClick={(e) => {
              if (!hasPlayUrl) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const pos = (e.clientX - rect.left) / rect.width;
              onSeek(Math.floor(pos * songDuration));
            }}
          >
            <div
              className="absolute top-0 left-0 h-full bg-white/80 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `${progress}%`, transform: `translate(-50%, -50%)` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs font-medium text-white/40 uppercase tracking-widest">
            <span>{formatTime(currentTime)}</span>
            <span>-{formatTime(remainingTime)}</span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-between mb-12 px-2">
          <button className="text-white/40 hover:text-white transition-colors active:scale-90">
            <span className="material-icons-round !text-3xl">shuffle</span>
          </button>

          <div className="flex items-center gap-8">
            <button className="text-white hover:text-white/80 transition-transform active:scale-90">
              <span className="material-icons-round !text-5xl">skip_previous</span>
            </button>
            <button
              onClick={hasPlayUrl ? onTogglePlay : undefined}
              className={`w-20 h-20 flex items-center justify-center rounded-full transition-transform active:scale-95 shadow-2xl ${!hasPlayUrl ? 'bg-white/30 cursor-not-allowed' : 'bg-white text-black hover:scale-105'}`}
              disabled={!hasPlayUrl}
            >
              <span className="material-icons-round !text-5xl translate-x-0.5">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
            <button className="text-white hover:text-white/80 transition-transform active:scale-90">
              <span className="material-icons-round !text-5xl">skip_next</span>
            </button>
          </div>

          <button className="text-white/40 hover:text-white transition-colors active:scale-90">
            <span className="material-icons-round !text-3xl">repeat</span>
          </button>
        </div>

        {/* Bottom Utility Bar */}
        <div className="space-y-10">
          <div className="flex items-center gap-4 px-2">
            <span className="material-icons-round text-white/40 text-sm">volume_mute</span>
            <div className="relative flex-grow h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-[65%] bg-white/40 rounded-full"></div>
            </div>
            <span className="material-icons-round text-white/40 text-sm">volume_up</span>
          </div>

          <div className="flex justify-around items-center px-4">
            <button className="flex flex-col items-center gap-1 text-white/60 hover:text-white transition-colors group">
              <span className="material-icons-round !text-2xl group-active:scale-90">chat_bubble_outline</span>
              <span className="text-[10px] font-bold uppercase tracking-tighter">歌词</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-white/60 hover:text-white transition-colors group">
              <span className="material-icons-round !text-2xl group-active:scale-90">play_circle_outline</span>
              <span className="text-[10px] font-bold uppercase tracking-tighter">播放</span>
            </button>
          </div>
        </div>
      </main>

      {/* Home Indicator mimicking iOS */}
      <div
        className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/20 rounded-full z-20 cursor-pointer"
        onClick={onClose}
      ></div>
    </div>
  );
};

export default NowPlaying;
