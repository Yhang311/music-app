import { SearchResponse, Song, ApiSong } from '../types';

const API_BASE_URL = 'http://39.101.68.123:8000';

/**
 * 将后端 API 返回的歌曲数据转换为前端 Song 格式
 */
function convertApiSongToSong(apiSong: ApiSong): Song {
  // 生成专辑封面 URL (使用 picsum 作为占位符)
  const coverUrl = `https://picsum.photos/seed/${apiSong.id}/400/400`;

  const song = {
    id: String(apiSong.id),
    title: apiSong.name,
    artist: apiSong.artist,
    album: apiSong.album,
    coverUrl: coverUrl,
    duration: 210, // 默认时长，API 暂未返回
    playUrl: apiSong.download_url, // 直接使用 API 返回的音源 URL
  };

  console.log('[转换歌曲]', apiSong.name, '-> playUrl:', apiSong.download_url?.substring(0, 50) + '...');

  return song;
}

/**
 * 搜索歌曲
 * @param keyword 搜索关键词
 * @param limit 返回结果数量，默认 20
 */
export async function searchSongs(
  keyword: string,
  limit: number = 20
): Promise<Song[]> {
  try {
    const url = `${API_BASE_URL}/search`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        keyword: keyword,
        limit: limit,
      }),
    });

    if (!response.ok) {
      throw new Error(`API 请求失败: ${response.status}`);
    }

    const data: SearchResponse = await response.json();

    // 将 API 返回的歌曲转换为前端格式（已包含 playUrl）
    return data.songs.map(convertApiSongToSong);
  } catch (error) {
    console.error('搜索失败:', error);
    throw error;
  }
}
