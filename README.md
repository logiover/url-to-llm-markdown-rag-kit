# URL to Clean LLM Markdown RAG Starter Kit

Convert any web page into boilerplate-free, token-optimized Markdown for LangChain, LlamaIndex, Claude, and GPT pipelines.

- **Interactive Playground & Free API Key ($0 BASIC tier):** https://rapidapi.com/logiover/api/web-page-to-clean-llm-markdown-api
- **Full OpenAPI Docs & Code Examples:** https://logiover.com/apis/web-page-to-clean-llm-markdown-api/
- **All 20 Edge REST APIs:** https://logiover.com/apis/

## Quick Start

1. Subscribe to the free BASIC tier ($0/mo) on [RapidAPI Hub](https://rapidapi.com/logiover/api/web-page-to-clean-llm-markdown-api).
2. Copy `.env.example` to `.env` and set your `RAPIDAPI_KEY`.
3. Run Node.js (v22+) or Python:

```bash
# Node.js / TypeScript
cp .env.example .env
npm start

# Python
export RAPIDAPI_KEY="your_key"
python client.py
```

## cURL Example

```bash
curl "https://web-page-to-clean-llm-markdown-api.p.rapidapi.com/extract?url=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FMarkdown" \
  -H "X-RapidAPI-Key: YOUR_RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: web-page-to-clean-llm-markdown-api.p.rapidapi.com"
```

## n8n Workflow

Import `workflow.n8n.json` directly into n8n (**Import from File**), set `RAPIDAPI_KEY` in your n8n environment variables, and click **Execute**.

## License

MIT — client wrapper & starter templates only.
