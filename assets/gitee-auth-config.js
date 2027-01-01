/* Gitee OAuth 公开配置：client_id 可以公开，client_secret 绝不能写进前端。 */
window.CHWMQ_GITEE_AUTH = {
  clientId: "ef9017f13a9eaf1090716b04a92afa8e76cd7f9a21366471d2314a2e82a41285",
  redirectUri: "https://chwmq.github.io/gitee-callback.html",
  authorizeEndpoint: "https://gitee.com/oauth/authorize",
  scope: "user_info",
  /* 部署 server/gitee-oauth-worker.js 后，把 Worker 地址填在这里，例如：
     https://chwmq-gitee-auth.example.workers.dev */
  apiBase: ""
};
