export async function onRequest(context) {
  const req = context.request;
  const url = new URL(req.url);
  const target = 'https://fuyeji-api.netlify.app' + url.pathname + url.search;
  const init = { method: req.method, headers: { 'Content-Type': req.headers.get('Content-Type') || 'application/json' } };
  if (req.method !== 'GET' && req.method !== 'HEAD') init.body = await req.text();
  const resp = await fetch(target, init);
  const body = await resp.text();
  return new Response(body, { status: resp.status, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } });
}
