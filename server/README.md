# Gitee 登录服务端部署说明

GitHub Pages 只能托管静态页面，不能安全保存 `Client Secret`。  
`login.html` 与 `gitee-callback.html` 已经完成，但还需要部署一个服务端代理来用授权码换取 Gitee 用户资料。

## 文件

- `server/gitee-oauth-worker.js`：Cloudflare Worker 代码
- `assets/gitee-auth-config.js`：前端公开配置（已写入 Client ID 和回调地址）

## 部署 Worker（免费）

```bash
npm install -g wrangler
wrangler login
wrangler deploy server/gitee-oauth-worker.js --name chwmq-gitee-auth --compatibility-date 2026-01-01
wrangler secret put GITEE_CLIENT_ID
wrangler secret put GITEE_CLIENT_SECRET
```

部署完成后会得到一个 `https://chwmq-gitee-auth.<你的子域>.workers.dev` 地址，把它填入 `assets/gitee-auth-config.js` 的 `apiBase`：

```js
apiBase: "https://chwmq-gitee-auth.<你的子域>.workers.dev"
```

## 安全提醒

- `Client Secret` 只能保存在 Worker Secret 中，不要提交到 GitHub，也不要写进任何 HTML/JS。
- 如果 Secret 曾经发在聊天、截图或公开仓库里，请到 Gitee「设置 → 第三方应用」重置 Secret，再把新 Secret 填入 Worker。
- Gitee 应用回调地址保持为：`https://chwmq.github.io/gitee-callback.html`。
