import { CozeSongUrl, CozeStreamEvent } from '../types';

// Coze API 配置
const COZE_API_URL = 'https://api.coze.cn/v1/workflow/stream_run';
const COZE_WORKFLOW_ID = '7604708522765697078';
// 注意：在生产环境中，API Token 应该通过后端代理调用，而不是直接暴露在前端
const COZE_API_TOKEN = 'pat_iWNsaOlyHir8YkFP4BfUaWGNj9dU8xUKFb48ZO47bRQhHRvy127lxrBOBlsFRCo3';

/**
 * 调用 Coze 工作流 API 获取歌曲播放 URL
 * @param songIds 歌曲 ID 列表
 * @returns 返回歌曲 URL 数据列表
 */
export async function getSongPlayUrls(songIds: number[]): Promise<CozeSongUrl[]> {
  console.log('[Coze API] 开始获取播放 URL, 歌曲 IDs:', songIds);

  try {
    const response = await fetch(COZE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COZE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        workflow_id: COZE_WORKFLOW_ID,
        parameters: {
          input: songIds,
        },
      }),
    });

    console.log('[Coze API] 响应状态:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Coze API] 错误响应:', errorText);
      throw new Error(`Coze API 请求失败: ${response.status}`);
    }

    // 解析流式响应
    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let songUrls: CozeSongUrl[] = [];
    let rawResponse = '';

    if (!reader) {
      throw new Error('无法读取响应流');
    }

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      rawResponse += chunk;
      const lines = chunk.split('\n');

      for (const line of lines) {
        console.log('[Coze API] 原始行:', line);

        if (line.startsWith('data:')) {
          const jsonStr = line.slice(5).trim();
          if (jsonStr) {
            try {
              const eventData: CozeStreamEvent = JSON.parse(jsonStr);
              console.log('[Coze API] 解析后的事件数据:', eventData);

              // 检查不同的可能数据路径
              if (eventData.content?.output) {
                const urls = eventData.content.output || [];
                console.log('[Coze API] 从 content.output 获取到 URL:', urls);
                songUrls = [...songUrls, ...urls];
              } else if (eventData.data?.output) {
                const urls = eventData.data.output || [];
                console.log('[Coze API] 从 data.output 获取到 URL:', urls);
                songUrls = [...songUrls, ...urls];
              } else if (Array.isArray(eventData.output)) {
                console.log('[Coze API] 从 output 获取到 URL:', eventData.output);
                songUrls = [...songUrls, ...eventData.output];
              } else {
                console.log('[Coze API] 事件数据结构:', JSON.stringify(eventData, null, 2));
              }
            } catch (e) {
              console.warn('[Coze API] 解析 JSON 失败:', e, '原始字符串:', jsonStr);
            }
          }
        }
      }
    }

    console.log('[Coze API] 完整响应:', rawResponse);
    console.log('[Coze API] 最终获取到的 URL 数量:', songUrls.length);
    console.log('[Coze API] URL 列表:', songUrls);

    return songUrls;
  } catch (error) {
    console.error('[Coze API] 获取歌曲播放 URL 失败:', error);
    throw error;
  }
}

/**
 * 批量获取歌曲播放 URL
 * @param songs 歌曲列表
 * @returns 返回带有播放 URL 的歌曲映射 Map<songId, playUrl>
 */
export async function fetchPlayUrlsForSongs(songs: { id: number }[]): Promise<Map<number, string>> {
  const songIds = songs.map(s => s.id);
  const urlMap = new Map<number, string>();

  console.log('[Coze API] 批量获取 URL, 歌曲数量:', songs.length);

  try {
    const results = await getSongPlayUrls(songIds);

    // 构建 ID -> URL 映射
    for (const item of results) {
      if (item.url) {
        urlMap.set(item.id, item.url);
        console.log(`[Coze API] 映射歌曲 ${item.id} -> ${item.url}`);
      }
    }

    console.log('[Coze API] 最终映射结果:', urlMap);

    return urlMap;
  } catch (error) {
    console.error('[Coze API] 批量获取播放 URL 失败:', error);
    return urlMap;
  }
}
