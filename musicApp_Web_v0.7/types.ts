// 前端使用的 Song 接口
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: number; // In seconds
  playUrl?: string; // 可播放的音频 URL
}

// 后端 API 返回的歌曲数据格式
export interface ApiSong {
  id: number;
  name: string;
  artist: string;
  album: string;
  download_url: string;  // API 返回的音源 URL
}

// 后端 API 搜索响应格式
export interface SearchResponse {
  ids: number[];
  songs: ApiSong[];
}

// Coze API 返回的歌曲 URL 数据格式
export interface CozeSongUrl {
  id: number;
  url: string;
  size: number;
  time: number;
  type: string;
}

// Coze API 响应格式
export interface CozeResponse {
  output: CozeSongUrl[];
}

// Coze 流式响应事件格式
export interface CozeStreamEvent {
  event: string;
  content?: CozeResponse;
  [key: string]: any;
}

export type ViewState = 'search' | 'library';
