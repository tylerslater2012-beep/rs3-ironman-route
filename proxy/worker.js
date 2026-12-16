// Cloudflare Worker: CORS proxy for the RuneScape Platform API (Adventurer's Log + Hiscores)
// Deploy, then paste the worker URL into the "Proxy URL" box on the route page.
// Requests look like: https://YOUR-WORKER/playerData/NAME?includeSkills=true&includeQuests=true
export default {
  async fetch(req) {
    const u = new URL(req.url);
    const ok = /^\/(playerData|playerQuests|playerEvents)\/[^/]+$/.test(u.pathname);
    if (!ok) return new Response('Not found', {status: 404});
    const up = 'https://secure.runescape.com/m=adventurers-log/api/v1' + u.pathname + u.search;
    const cache = caches.default; let res = await cache.match(up);
    if (!res) {
      res = await fetch(up, {headers: {'User-Agent': 'HCIM-route-tracker (personal project; contact: you@example.com)'}});
      res = new Response(res.body, res); res.headers.set('Cache-Control', 'max-age=30');
      await cache.put(up, res.clone());
    }
    res = new Response(res.body, res);
    res.headers.set('Access-Control-Allow-Origin', '*');
    return res;
  }
};
