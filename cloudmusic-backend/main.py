from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import requests
from coze_reset import coze_song_url

app = FastAPI(title="网易云音乐搜索API")

# 添加CORS中间件，允许跨域请求
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SearchRequest(BaseModel):
    keyword: str
    limit: int = 5


class SongInfo(BaseModel):
    id: int
    name: str
    artist: str
    album: str
    url: str
    download_url: str | None = None


class SearchResponse(BaseModel):
    ids: List[int]
    songs: List[SongInfo]


class SongURLResult(BaseModel):
    id: int
    type: str
    level: str
    size: int
    time: int
    url: str


class SearchWithURLResponse(BaseModel):
    ids: List[int]
    songs: List[SongInfo]

def search_songs_api(keyword: str, limit: int = 5):
    """
    获取网易云音乐搜索结果中前N首歌的URL和ID
    :param keyword: 搜索关键词
    :param limit: 获取结果数量，默认为5
    :return: 歌曲信息列表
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

                for song in songs:
                    song_id = song['id']
                    song_name = song['name']
                    artist_name = song['artists'][0]['name']
                    album_name = song['album']['name']
                    song_url = f"https://music.163.com/#/song?id={song_id}"

                    song_info = {
                        'id': song_id,
                        'name': song_name,
                        'artist': artist_name,
                        'album': album_name,
                        'url': song_url
                    }
                    results.append(song_info)

                return results
            else:
                return []
        else:
            return []

    except Exception as e:
        print(f"发生错误: {e}")
        return []


@app.get("/", tags=["首页"])
def read_root():
    return {
        "message": "网易云音乐搜索API",
        "endpoints": {
            "search": "/search",
            "search_ids": "/search/ids"
        }
    }


@app.get("/search", response_model=SearchResponse, tags=["搜索"])
def search(keyword: str, limit: int = 5):
    """
    搜索歌曲并返回完整信息和ID数组
    """
    if not keyword:
        raise HTTPException(status_code=400, detail="关键词不能为空")

    results = search_songs_api(keyword, limit)

    if not results:
        raise HTTPException(status_code=404, detail="未找到相关歌曲")

    # 提取所有ID
    ids = [song['id'] for song in results]

    return {
        "ids": ids,
        "songs": results
    }


@app.get("/search/ids", response_model=List[int], tags=["搜索"])
def search_ids(keyword: str, limit: int = 5):
    """
    搜索歌曲并只返回ID数组
    """
    if not keyword:
        raise HTTPException(status_code=400, detail="关键词不能为空")

    results = search_songs_api(keyword, limit)

    if not results:
        raise HTTPException(status_code=404, detail="未找到相关歌曲")

    # 只返回ID数组
    ids = [song['id'] for song in results]
    return ids


@app.post("/search", response_model=SearchWithURLResponse, tags=["搜索获得歌曲URL"])
def search_post(request: SearchRequest):
    """
    POST方式搜索歌曲并返回完整信息和ID数组和URL
    """
    results = search_songs_api(request.keyword, request.limit)

    if not results:
        raise HTTPException(status_code=404, detail="未找到相关歌曲")

    # 提取所有ID
    ids = [song['id'] for song in results]

    # 获取下载URL
    url_results = coze_song_url(ids)
    urls = [song['url'] for song in url_results['output']]

    # 将下载URL合并到对应的歌曲信息中
    for i, song in enumerate(results):
        if i < len(urls):
            song['download_url'] = urls[i]

    return {
        "ids": ids,
        "songs": results
    }



if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
