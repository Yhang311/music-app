
import os
import dotenv
dotenv.load_dotenv()

import json
from typing import List

from cozepy import COZE_CN_BASE_URL
from cozepy import Coze, TokenAuth, Message, ChatStatus, MessageContentType  # noqa

coze_api_token = os.getenv("COZE_API")
coze_api_base = COZE_CN_BASE_URL
coze = Coze(auth=TokenAuth(token=coze_api_token), base_url=coze_api_base)
workflow_id = os.getenv("WORKFLOW_ID")

def coze_song_url(ids:List[int]):
    workflow = coze.workflows.runs.create(
        workflow_id=workflow_id,
        parameters={
            "input": ids
            }
    )

    return json.loads(workflow.data)



if __name__ == "__main__":

    # 解析输出
    songIDs = [
            1469041281,
            2166788095,
            1980472718,
            1442320451,
            2676001035
        ]
    result = coze_song_url(songIDs)
    output = result["output"]


    print("=" * 60)
    print(f"共获取 {len(output)} 首歌曲:")
    print("=" * 60)

    for song in output:
        print(f"\nID: {song['id']}")
        print(f"类型: {song['type']}")
        print(f"音质: {song['level']}")
        print(f"大小: {round(song['size'] / (1024 * 1024), 2)} MB")
        print(f"时长: {song['time'] // 1000} 秒")
        print(f"下载链接: {song['url']}")



