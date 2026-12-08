import os, sys, requests

HOST = "web-page-to-clean-llm-markdown-api.p.rapidapi.com"
API_KEY = os.environ["RAPIDAPI_KEY"]

def url_to_markdown(target_url: str):
    r = requests.get(
        f"https://{HOST}/extract",
        params={"url": target_url},
        headers={"X-RapidAPI-Key": API_KEY, "X-RapidAPI-Host": HOST},
        timeout=20,
    )
    return r.json()

if __name__ == "__main__":
    u = sys.argv[1] if len(sys.argv) > 1 else "https://en.wikipedia.org/wiki/Markdown"
    print(url_to_markdown(u))
