"""
Coze Workflow API 调用脚本
用于向Coze工作流发送歌曲ID数组并获取结果
"""
import requests
import json
from get_ids import get_ids


def parse_song_urls(json_output):
    """
    解析Coze返回的歌曲URL数据

    参数:
        json_output: Coze API返回的JSON字符串或字典

    返回:
        list: 包含歌曲信息的字典列表，包含id和url
    """
    if isinstance(json_output, str):
        data = json.loads(json_output)
    else:
        data = json_output

    songs = data.get("output", [])
    return [
        {
            "id": song.get("id"),
            "name": f"歌曲_{song.get('id')}",
            "url": song.get("url"),
            "size_mb": round(song.get("size", 0) / (1024 * 1024), 2),
            "duration_sec": song.get("time"),
            "type": song.get("type")
        }
        for song in songs
    ]


def get_coze_response(song_ids):
    """
    调用Coze工作流API，返回原始响应数据

    参数:
        song_ids: 歌曲ID列表

    返回:
        API返回的所有数据
    """
    url = "https://api.coze.cn/v1/workflow/stream_run"

    headers = {
        "Authorization": "Bearer pat_iWNsaOlyHir8YkFP4BfUaWGNj9dU8xUKFb48ZO47bRQhHRvy127lxrBOBlsFRCo3",
        "Content-Type": "application/json"
    }

    data = {
        "workflow_id": "7604708522765697078",
        "parameters": {
            "input": song_ids
        }
    }

    response = requests.post(url, headers=headers, json=data, stream=True)

    results = []
    for line in response.iter_lines():
        if line:
            line_str = line.decode('utf-8')
            if line_str.startswith('data:'):
                json_str = line_str[5:].strip()
                json_data = json.loads(json_str)
                results.append(json_data)

    return results


if __name__ == "__main__":
    song_ids = get_ids("杨和苏", 5)
    result = get_coze_response(song_ids)

    # 获取原始输出
    raw_output = result[0]["content"]

    # 解析并格式化输出
    songs = parse_song_urls(raw_output)

    # 打印格式化结果
    print("=" * 60)
    print(f"共获取 {len(songs)} 首歌曲:")
    print("=" * 60)
    for song in songs:
        print(f"\n🎵 ID: {song['id']}")
        print(f"   类型: {song['type']}")
        print(f"   大小: {song['size_mb']} MB")
        print(f"   时长: {song['duration_sec']} 秒")
        print(f"   下载链接: {song['url']}")

    # 如果需要纯URL列表
    print("\n" + "=" * 60)
    print("纯URL列表:")
    print("=" * 60)
    for _,song in enumerate(songs):
        print(_,song['url'])
