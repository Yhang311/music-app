import requests
import json

url = "39.101.68.123:8000/search"

payload = json.dumps({
   "keyword": "Justin Bieber",
   "limit": 5
})
headers = {
   'Content-Type': 'application/json'
}

response = requests.request("POST", url, headers=headers, data=payload)

print(response.text)
