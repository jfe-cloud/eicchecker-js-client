import requests

resp = requests.post(
    "https://eicchecker.ch/api/v1/validate",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={"code": "12X-0000000002-J"},
)

print(resp.json())

