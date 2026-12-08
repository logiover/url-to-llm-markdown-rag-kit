const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
if (!RAPIDAPI_KEY) throw new Error('Set RAPIDAPI_KEY in .env');

const HOST = 'web-page-to-clean-llm-markdown-api.p.rapidapi.com';

export async function urlToMarkdown(targetUrl: string) {
  const res = await fetch(`https://${HOST}/extract?url=${encodeURIComponent(targetUrl)}`, {
    headers: { 'X-RapidAPI-Key': RAPIDAPI_KEY, 'X-RapidAPI-Host': HOST },
  });
  return res.json();
}

export async function batchToMarkdown(urls: string[]) {
  const res = await fetch(`https://${HOST}/batch/extract`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': HOST,
    },
    body: JSON.stringify({ urls }),
  });
  return res.json();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const url = process.argv[2] || 'https://en.wikipedia.org/wiki/Markdown';
  console.log(JSON.stringify(await urlToMarkdown(url), null, 2));
}
