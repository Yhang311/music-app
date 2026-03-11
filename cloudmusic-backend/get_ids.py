import requests
from typing import List

def get_ids(name:str,limt_num:int) -> List[int]:
    url = f"http://39.101.68.123:8000/search/ids?keyword={name}&limit={limt_num}"

    payload = {}
    headers = {}

    response = requests.get(url, headers=headers, params=payload)

    # 解析JSON响应，返回整数列表
    return response.json()

if __name__ == "__main__":
    print(get_ids("周杰伦", 5))