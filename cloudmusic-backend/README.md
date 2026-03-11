# 网易云音乐搜索API

一个简单易用的网易云音乐搜索工具，支持根据关键词搜索歌曲并获取歌曲ID、URL等信息。

## 功能特性

- 🔍 根据关键词搜索网易云音乐歌曲
- 📋 获取歌曲ID数组（List[int]）
- 🎵 获取歌曲详细信息（歌名、歌手、专辑、URL）
- ⚡ 支持FastAPI REST API接口
- 🚀 简单易用的Python脚本

## 安装

### FastAPI版本（推荐）

如需使用API服务，安装完整依赖：

```bash
pip install -r requirements.txt
```

### 基础版本

只需要安装 `requests` 库：

```bash
pip install requests
```

## FastAPI服务

### 启动服务

```bash
# 启动FastAPI服务器
python -m uvicorn main:app --reload

# 或者指定端口
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

### API端点

服务启动后访问 `http://localhost:8000` 查看API文档。

#### 1. 搜索歌曲（GET）

**请求**：
```
GET /search?keyword=Justin+Bieber&limit=5
```

**响应**：
```json
{
  "ids": [18638057, 1830419924, 18638060, 36496695, 472361096],
  "songs": [
    {
      "id": 18638057,
      "name": "Baby",
      "artist": "Justin Bieber",
      "album": "Baby",
      "url": "https://music.163.com/#/song?id=18638057"
    }
  ]
}
```

#### 2. 仅获取ID数组（GET）

**请求**：
```
GET /search/ids?keyword=Justin+Bieber&limit=5
```

**响应**：
```json
[18638057, 1830419924, 18638060, 36496695, 472361096]
```

#### 3. 搜索歌曲（POST）

**请求**：
```
POST /search
Content-Type: application/json

{
  "keyword": "Justin Bieber",
  "limit": 5
}
```

## 使用方法

### 1. 命令行脚本

#### 使用默认关键词搜索

```bash
python get_song_url.py
```

#### 使用自定义关键词搜索

```bash
python get_song_url.py "Peaches Justin Bieber"
python get_song_url.py "周杰伦 晴天"
```

### 2. 获取ID数组

使用 `get_ids_array.py` 获取歌曲ID数组：

```python
from get_ids_array import get_song_ids_array

# 获取ID数组
ids = get_song_ids_array("Justin Bieber", limit=5)
print(ids)  # 输出: [18638057, 1830419924, 18638060, ...]
```

### 3. 在代码中导入使用

```python
from get_song_url import search_songs

# 搜索歌曲
results = search_songs("Justin Bieber", limit=5)

# 遍历结果
for song in results:
    print(f"{song['name']} - {song['artist']}")
    print(f"ID: {song['id']}")
    print(f"URL: {song['url']}")
```

## 文件说明

| 文件 | 说明 |
|------|------|
| `get_song_url.py` | 基础搜索脚本，支持命令行参数 |
| `get_ids_array.py` | 获取ID数组的独立脚本 |
| `main.py` | FastAPI服务主文件 |
| `requirements.txt` | 项目依赖配置 |

## 示例输出

```
搜索关键词: Justin Bieber
找到 5 首歌曲:
================================================================================
1. Baby - Justin Bieber
   专辑: Baby
   ID: 18638057
   URL: https://music.163.com/#/song?id=18638057
--------------------------------------------------------------------------------
2. Peaches - Justin Bieber
   专辑: Justice (中国特别版)
   ID: 1830419924
   URL: https://music.163.com/#/song?id=1830419924
--------------------------------------------------------------------------------
```

## 返回数据格式

### 歌曲信息对象

```python
{
    'id': int,           # 歌曲ID
    'name': str,         # 歌曲名称
    'artist': str,       # 歌手名称
    'album': str,        # 专辑名称
    'url': str          # 网易云音乐链接
}
```

### ID数组

```python
List[int]  # 例如: [18638057, 1830419924, 18638060]
```

## 注意事项

- 本工具仅用于学习和个人使用
- 请遵守网易云音乐的使用条款
- API可能会受到网络限制或频率限制

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
