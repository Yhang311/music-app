"""
网易云音乐搜索 - 获取歌曲ID数组
独立版本，不需要FastAPI
"""
import requests
from typing import List


def get_song_ids_array(keyword: str, limit: int = 5) -> List[int]:
    """
    搜索歌曲并返回ID数组 (List[int])

    参数:
        keyword: 搜索关键词
        limit: 返回结果数量，默认5首

    返回:
        List[int]: 歌曲ID数组
    """
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Referer': 'https://music.163.com/',
        'Content-Type': 'application/x-www-form-urlencoded'
    }

    params = {
        's': keyword,
        'type': '1',
        'offset': '0',
        'limit': str(limit)
    }

    try:
        api_url = "https://music.163.com/api/search/get/web"
        response = requests.get(api_url, params=params, headers=headers)

        if response.status_code == 200:
            data = response.json()

            if data.get('result') and data['result'].get('songs'):
                songs = data['result']['songs']
                # 提取所有ID，形成整数数组
                ids = [song['id'] for song in songs]
                return ids
            else:
                return []
        else:
            print(f"请求失败，状态码: {response.status_code}")
            return []

    except Exception as e:
        print(f"发生错误: {e}")
        return []


def get_songs_with_ids(keyword: str, limit: int = 5) -> dict:
    """
    搜索歌曲并返回包含ID数组和歌曲详细信息的结果

    返回格式:
    {
        "ids": List[int],
        "songs": List[dict]
    }
    """
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Referer': 'https://music.163.com/',
        'Content-Type': 'application/x-www-form-urlencoded'
    }

    params = {
        's': keyword,
        'type': '1',
        'offset': '0',
        'limit': str(limit)
    }

    try:
        api_url = "https://music.163.com/api/search/get/web"
        response = requests.get(api_url, params=params, headers=headers)

        if response.status_code == 200:
            data = response.json()

            if data.get('result') and data['result'].get('songs'):
                songs = data['result']['songs']
                results = []
                ids = []

                for song in songs:
                    song_id = song['id']
                    ids.append(song_id)

                    song_info = {
                        'id': song_id,
                        'name': song['name'],
                        'artist': song['artists'][0]['name'],
                        'album': song['album']['name'],
                        'url': f"https://music.163.com/#/song?id={song_id}"
                    }
                    results.append(song_info)

                return {
                    "ids": ids,
                    "songs": results,
                    "count": len(results)
                }
            else:
                return {"ids": [], "songs": [], "count": 0}
        else:
            return {"ids": [], "songs": [], "count": 0}

    except Exception as e:
        print(f"发生错误: {e}")
        return {"ids": [], "songs": [], "count": 0}


if __name__ == "__main__":
    # 示例1：只获取ID数组
    print("示例1: 获取ID数组")
    print("=" * 50)
    keyword = "Caviar"
    ids = get_song_ids_array(keyword, limit=5)

    print(f"搜索关键词: {keyword}")
    print(f"ID数组: {ids}")
    print(f"数组类型: {type(ids)}")
    print(f"数组长度: {len(ids)}")
    print()

    # 示例2：获取完整信息（包含ID数组）
    print("示例2: 获取完整信息")
    print("=" * 50)
    result = get_songs_with_ids(keyword, limit=5)

    print(f"搜索关键词: {keyword}")
    print(f"找到 {result['count']} 首歌曲")
    print(f"\nID数组: {result['ids']}")
    print(f"ID数组类型: {type(result['ids'])}")
    print("\n歌曲详情:")
    for i, song in enumerate(result['songs'], 1):
        print(f"{i}. {song['name']} - {song['artist']}")
        print(f"   ID: {song['id']} (类型: {type(song['id'])})")
        print(f"   专辑: {song['album']}")
        print(f"   URL: {song['url']}")

print("\n" + "=" * 50)
print(ids)

print("\n" + "=" * 50)
print(result)