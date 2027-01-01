/**
 * CHWMQ Gitee OAuth 服务端代理（Cloudflare Worker）
 *
 * 作用：用服务端保存的 client_secret 向 Gitee 换取 access_token，并读取用户资料后返回前端。
 * 前端永远拿不到 client_secret 和 access_token。
 *
 * 部署前设置两个 Secret：
 *   wrangler secret put GITEE_CLIENT_ID
 *   wrangler secret put GITEE_CLIENT_SECRET
 * 可选 Secret：
 *   wrangler secret put ALLOWED_ORIGINS   // 逗号分隔，默认已包含 chwmq.github.io 与 chwmq.xn--6or.gay
 *
 * 部署：
 *   wrangler deploy gitee-oauth-worker.js --name chwmq-gitee-auth --compatibility-date 2026-01-01
 */

const REDIRECT_URI = 'https://chwmq.github.io/gitee-callback.html';
const DEFAULT_ORIGINS = [
  'https://chwmq.github.io',
  'http://chwmq.github.io',
  'https://chwmq.xn--6or.gay',
  'http://chwmq.xn--6or.gay',
  'https://chwmq.cc.cd',
  'http://chwmq.cc.cd'
];

function allowedOrigin(request, env) {
  const origin = request.headers.get('Origin') || '';
  if (!origin) return '';
  const extra = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  return DEFAULT_ORIGINS.concat(extra).includes(origin) ? origin : '';
}

function json(data, status, origin, extraHeaders) {
  const headers = new Headers(extraHeaders || {});
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  }
  return new Response(JSON.stringify(data), { status: status || 200, headers });
}

function corsPreflight(origin) {
  const headers = new Headers();
  headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type');
  headers.set('Access-Control-Max-Age', '86400');
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  }
  return new Response(null, { status: 204, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = allowedOrigin(request, env);

    if (request.method === 'OPTIONS') return corsPreflight(origin);
    if (request.method === 'GET' && url.pathname === '/health') {
      return json({ ok: true, service: 'chwmq-gitee-auth' }, 200, origin);
    }
    if (request.method !== 'POST' || (url.pathname !== '/' && url.pathname !== '/token')) {
      return json({ error: 'not_found', message: '接口不存在' }, 404, origin);
    }
    if (!origin) {
      return new Response(JSON.stringify({ error: 'origin_not_allowed', message: '来源未授权' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      });
    }

    if (!env.GITEE_CLIENT_ID || !env.GITEE_CLIENT_SECRET) {
      return json({ error: 'server_not_configured', message: '服务端尚未配置 Gitee 凭证' }, 500, origin);
    }

    let payload = {};
    try {
      payload = await request.json();
    } catch (e) {
      return json({ error: 'bad_request', message: '请求格式不正确' }, 400, origin);
    }

    const code = typeof payload.code === 'string' ? payload.code.trim() : '';
    if (!code || code.length > 512) {
      return json({ error: 'missing_code', message: '缺少授权码' }, 400, origin);
    }

    const tokenBody = new URLSearchParams({
      grant_type: 'authorization_code',
      code: code,
      client_id: env.GITEE_CLIENT_ID,
      redirect_uri: REDIRECT_URI,
      client_secret: env.GITEE_CLIENT_SECRET
    });

    let tokenData = {};
    try {
      const tokenRes = await fetch('https://gitee.com/oauth/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json',
          'User-Agent': 'CHWMQ-Gitee-Login/1.0'
        },
        body: tokenBody.toString()
      });
      tokenData = await tokenRes.json().catch(() => ({}));
      if (!tokenRes.ok || !tokenData.access_token) {
        return json({ error: 'token_exchange_failed', message: 'Gitee 授权已失效，请重新登录' }, 502, origin);
      }
    } catch (e) {
      return json({ error: 'token_request_failed', message: '暂时无法连接 Gitee，请稍后再试' }, 502, origin);
    }

    let userData = {};
    try {
      const userRes = await fetch('https://gitee.com/api/v5/user?access_token=' + encodeURIComponent(tokenData.access_token), {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'CHWMQ-Gitee-Login/1.0'
        }
      });
      userData = await userRes.json().catch(() => ({}));
      if (!userRes.ok || !userData.id) {
        return json({ error: 'user_fetch_failed', message: '无法读取 Gitee 用户信息，请重新登录' }, 502, origin);
      }
    } catch (e) {
      return json({ error: 'user_request_failed', message: '暂时无法读取 Gitee 用户信息' }, 502, origin);
    }

    const user = {
      id: userData.id,
      login: userData.login,
      name: userData.name || userData.login,
      avatar_url: userData.avatar_url || '',
      html_url: userData.html_url || '',
      bio: userData.bio || ''
    };
    return json({ ok: true, user: user }, 200, origin);
  }
};
