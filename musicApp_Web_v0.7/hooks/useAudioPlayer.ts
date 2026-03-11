import { useState, useEffect, useRef, useCallback } from 'react';
import { Song } from '../types';

interface UseAudioPlayerOptions {
  onSongEnd?: () => void;
}

interface UseAudioPlayerReturn {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playSong: (song: Song) => void;
  togglePlay: () => void;
  seek: (time: number) => void;
  stop: () => void;
  hasPlayUrl: boolean;
}

export function useAudioPlayer(options: UseAudioPlayerOptions = {}): UseAudioPlayerReturn {
  const { onSongEnd } = options;

  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressUpdateIntervalRef = useRef<number | null>(null);

  // 初始化或更新音频元素
  useEffect(() => {
    if (!currentSong?.playUrl) {
      // 如果没有播放 URL，销毁音频元素
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      return;
    }

    // 创建新的音频元素
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    const audio = audioRef.current;

    // 设置音频源
    audio.src = currentSong.playUrl;
    audio.preload = 'metadata';

    // 设置时长
    const handleLoadedMetadata = () => {
      setDuration(audio.duration || currentSong.duration);
    };

    // 播放结束
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      onSongEnd?.();
    };

    // 更新进度
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    // 播放错误
    const handleError = (e: Event) => {
      console.error('音频播放错误:', e);
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('error', handleError);
    };
  }, [currentSong?.playUrl, currentSong?.duration, onSongEnd]);

  // 播放/暂停控制
  useEffect(() => {
    if (!audioRef.current || !currentSong?.playUrl) return;

    if (isPlaying) {
      audioRef.current.play().catch(err => {
        console.error('播放失败:', err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSong?.playUrl]);

  // 播放歌曲
  const playSong = useCallback((song: Song) => {
    console.log('[播放歌曲]', song.title, 'playUrl:', song.playUrl?.substring(0, 50) + '...');
    setCurrentSong(song);
    setCurrentTime(0);
    setDuration(song.duration);

    // 检查是否有播放 URL
    if (song.playUrl) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
      console.warn('歌曲没有播放 URL:', song.title);
    }
  }, []);

  // 切换播放状态
  const togglePlay = useCallback(() => {
    if (!currentSong?.playUrl) {
      console.warn('当前歌曲没有播放 URL');
      return;
    }
    setIsPlaying(prev => !prev);
  }, [currentSong?.playUrl]);

  // 跳转进度
  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  // 停止播放
  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  // 清理
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (progressUpdateIntervalRef.current) {
        clearInterval(progressUpdateIntervalRef.current);
      }
    };
  }, []);

  return {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    playSong,
    togglePlay,
    seek,
    stop,
    hasPlayUrl: !!currentSong?.playUrl,
  };
}
