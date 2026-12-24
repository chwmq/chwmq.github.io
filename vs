<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>A/RES/78/800 · 大会决议</title>
<link rel="stylesheet" href="https://miaoda.feishu.cn/fonts/css2?family=Noto+Serif+SC:wght@400;600;700;900&display=swap">
<style>
  /* ===== 基础 ===== */
  *{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --ink:#000;
    --link:#1f5fa8;
    --paper:#fff;
    --serif:"Times New Roman","Liberation Serif","Nimbus Roman","Noto Serif SC","Noto Serif CJK SC","Source Han Serif SC","Songti SC","SimSun","宋体",serif;
  }
  html,body{background:#e8e8e8;}
  body{
    font-family:var(--serif);
    color:var(--ink);
    display:flex;justify-content:center;
    padding:28px 12px 40px;
    -webkit-font-smoothing:antialiased;
  }

  /* ===== A4 纸张 ===== */
  .page{
    width:850px;
    min-height:1202px;
    background:var(--paper);
    box-shadow:0 2px 10px rgba(0,0,0,.18),0 12px 34px rgba(0,0,0,.10);
    padding:62px 82px 26px;
    display:flex;flex-direction:column;
    position:relative;
  }

  /* ===== 页眉第一行 ===== */
  .head-row{
    display:flex;justify-content:space-between;align-items:flex-end;
    padding-bottom:7px;
    border-bottom:1px solid var(--ink);
  }
  .head-row .un{
    margin-left:88px;
    font-size:17px;font-weight:600;letter-spacing:5px;
    line-height:1.1;
  }
  .head-row .symbol{
    font-family:"Times New Roman","Liberation Serif",serif;
    font-size:15px;line-height:1;
    white-space:nowrap;
  }
  .head-row .symbol .big{font-size:23px;}

  /* ===== 页眉第二行：会徽 + 大会 + Distr ===== */
  .head-main{
    display:flex;align-items:flex-start;
    margin-top:8px;
  }
  .emblem{
    width:80px;height:auto;flex:0 0 auto;display:block;
    margin-top:2px;
  }
  .organ{
    font-size:32px;font-weight:900;letter-spacing:15px;
    line-height:1.15;
    margin-left:16px;margin-top:8px;
    white-space:nowrap;
  }
  .distr{
    margin-left:auto;margin-right:96px;margin-top:9px;
    font-family:"Times New Roman","Liberation Serif",serif;
    font-size:11.5px;line-height:1.65;
    white-space:nowrap;
  }
  .head-gap{height:104px;}
  .rule-thick{border:none;border-top:2px solid var(--ink);}

  /* ===== 会议信息 ===== */
  .session{
    margin-top:18px;
    font-size:13.5px;font-weight:700;line-height:1.75;
  }
  .session p{max-width:480px;text-align:left;}

  /* ===== 决议标题区 ===== */
  .doc-type{
    margin-top:26px;
    text-align:center;
    font-size:18px;font-weight:700;letter-spacing:.5px;
  }
  .adopted{
    margin-top:12px;
    text-align:center;
    font-size:13px;
  }
  .adopted .docsym{color:var(--link);}
  .doc-title{
    margin-top:18px;
    padding-left:28px;
    font-size:15px;font-weight:700;line-height:1.6;
    text-align:left;
  }

  /* ===== 正文 ===== */
  .body-text{
    margin-top:14px;
    font-size:14.5px;line-height:2;
    text-align:justify;
  }
  .organ-line{
    text-align:center;font-weight:700;
    margin-bottom:6px;
  }
  .body-text p.pre{
    text-indent:2em;
    margin:0 0 4px;
  }
  .body-text .lead{font-weight:700;}
  .op{
    display:flex;align-items:baseline;
    padding-left:2em;
    margin:0 0 4px;
  }
  .op:first-of-type{margin-top:4px;}
  .op .num{flex:0 0 26px;}
  .op .txt{flex:1;text-align:justify;}

  /* ===== 通过日期与会议 ===== */
  .meeting{
    margin-top:40px;
    margin-right:82px;
    text-align:right;
    font-size:13.5px;line-height:1.8;
  }

  /* ===== 页脚：条码 + 回收 + 二维码 ===== */
  .footer{
    margin-top:auto;
    padding-top:30px;
  }
  .footer-inner{
    display:flex;justify-content:space-between;align-items:flex-end;
  }
  .barcode-block .nums{
    display:flex;gap:26px;
    font-family:"Times New Roman","Liberation Serif",serif;
    font-size:11.5px;line-height:1.2;
    margin-bottom:3px;
  }
  .barcode-block .bars{display:block;height:15px;width:196px;background:#000;}
  .recycle-block{display:flex;align-items:center;gap:6px;}
  .recycle-block .recycle-text{font-size:11px;letter-spacing:.5px;}
  .recycle-block svg.recycle{width:22px;height:22px;}
  .qr{
    width:62px;height:62px;margin-left:8px;
    display:block;
  }
  .qr svg{width:100%;height:100%;display:block;}

  /* ===== 响应式 ===== */
  @media (max-width:900px){
    body{padding:0;background:#fff;}
    .page{
      width:100%;min-height:100vh;
      box-shadow:none;
      padding:22px 18px 18px;
    }
    .head-row .un{margin-left:0;font-size:15px;letter-spacing:3px;}
    .head-row .symbol{font-size:13px;}
    .head-row .symbol .big{font-size:19px;}
    .emblem{width:54px;}
    .organ{font-size:22px;letter-spacing:8px;margin-top:4px;margin-left:10px;}
    .distr{margin-right:0;font-size:9.5px;margin-top:4px;}
    .head-gap{height:40px;}
    .session{font-size:12.5px;margin-top:14px;}
    .doc-type{font-size:16px;margin-top:20px;}
    .adopted{font-size:12px;}
    .doc-title{font-size:13.5px;padding-left:0;margin-top:14px;}
    .body-text{font-size:14px;line-height:1.95;}
    .op{padding-left:0;}
    .op .num{flex-basis:20px;}
    .meeting{margin-right:0;font-size:12.5px;margin-top:28px;}
    .barcode-block .bars{width:140px;height:12px;}
    .barcode-block .nums{gap:12px;font-size:9.5px;}
    .qr{width:46px;height:46px;}
  }

  /* ===== 打印 ===== */
  @media print{
    @page{size:A4;margin:0;}
    body{padding:0;background:#fff;}
    .page{box-shadow:none;margin:0 auto;}
  }
</style>
</head>
<body>

<article class="page">

  <!-- ===== 页眉：联合国 / 文号 ===== -->
  <div class="head-row">
    <div class="un">联合国</div>
    <div class="symbol"><span class="big">A</span>/RES/78/800</div>
  </div>

  <!-- ===== 页眉：会徽 + 大会 + 分发信息 ===== -->
  <div class="head-main">
    <img class="emblem" src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ZxazbP78ooiq35xAEKKcoJkLn1e" alt="联合国会徽">
    <div class="organ">大会</div>
    <div class="distr">
      Distr.: General<br>
      24 December 2026
    </div>
  </div>

  <div class="head-gap"></div>
  <hr class="rule-thick">

  <!-- ===== 届次与议程项目 ===== -->
  <div class="session">
    <p>第七十八届会议</p>
    <p>议程项目 11</p>
    <p>体育促进和平与发展</p>
  </div>

  <!-- ===== 决议标题 ===== -->
  <div class="doc-type">2026 年 12 月 24 日大会决议</div>
  <div class="adopted">[未经发交主要委员会而通过<span class="docsym">(A/78/L.800)</span>]</div>
  <div class="doc-title">78/800.　确认林某权同学在 800 米跑赛事最后一圈及 200 米短跑赛事中先后取得领先</div>

  <!-- ===== 正文 ===== -->
  <div class="body-text">
    <p class="organ-line">大会，</p>

    <p class="pre"><span class="lead">回顾</span>《联合国宪章》所载宗旨和原则，重申体育是促进相互了解、友谊与和平的重要桥梁，</p>

    <p class="pre"><span class="lead">又回顾</span>其 2015 年 9 月 25 日第 70/1 号决议，其中通过了《2030 年可持续发展议程》，确认体育运动对个人健康、青年赋权和社会凝聚力的积极贡献，</p>

    <p class="pre"><span class="lead">重申</span>体育精神的核心在于尊重规则、尊重对手、公平竞争与不断进取，</p>

    <p class="pre"><span class="lead">注意到</span>2026 年 12 月 24 日于同一场地举办的 800 米跑赛事中，林某权同学在最后一圈赛程中取得领先，</p>

    <p class="pre"><span class="lead">又注意到</span>同日同场地举办的 200 米短跑赛事中，林某权同学胜出，</p>

    <p class="pre"><span class="lead">确认</span>上述两次领先分别发生于 800 米跑赛事最后一圈赛程与 200 米短跑赛事，时间、地点清晰，赛事过程公开可核验，赛事记录真实有效，</p>

    <p class="op"><span class="num">1.</span><span class="txt"><span class="lead">确认</span>林某权同学于 2026 年 12 月 24 日在同一场地举办的 800 米跑赛事最后一圈赛程中取得领先；</span></p>

    <p class="op"><span class="num">2.</span><span class="txt"><span class="lead">确认</span>林某权同学于同日在同一场地举办的 200 米短跑赛事中胜出；</span></p>

    <p class="op"><span class="num">3.</span><span class="txt"><span class="lead">认定</span>上述两次领先事实分别发生于 800 米跑赛事最后一圈赛程与 200 米短跑赛事，时间、地点清晰，赛事过程公开可核验，赛事记录真实有效；</span></p>

    <p class="op"><span class="num">4.</span><span class="txt"><span class="lead">决定</span>将本决议及所确认之赛事记录一并存档，作为 2026 年 12 月 24 日两项赛事结果的正式记录。</span></p>
  </div>

  <!-- ===== 通过日期与会议 ===== -->
  <div class="meeting">
    2026 年 12 月 24 日<br>
    第 61 次全体会议
  </div>

  <!-- ===== 页脚条码 / 回收标识 / 二维码 ===== -->
  <div class="footer">
    <div class="footer-inner">
      <div class="barcode-block">
        <div class="nums">
          <span>26-80001 (C)</span>
          <span>141224</span>
          <span>171224</span>
        </div>
        <svg class="bars" id="barcode" viewBox="0 0 196 15" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"></svg>
      </div>
      <div class="recycle-block">
        <span class="recycle-text">请回收</span>
        <svg class="recycle" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g fill="none" stroke="#000" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
            <path d="M9.5 4.2 L12 2 L14.5 6.2"/>
            <path d="M14.5 6.2 L18.4 12.6"/>
            <path d="M18.4 12.6 L19.6 16.6"/>
            <path d="M19.6 16.6 L15.6 16.6"/>
            <path d="M15.6 16.6 L14.8 15.6"/>
            <path d="M9.2 19.8 L4.6 12.2"/>
            <path d="M4.6 12.2 L4.4 9.6"/>
            <path d="M4.4 9.6 L8 10.8"/>
            <path d="M8 10.8 L9.6 12.6"/>
            <path d="M9.2 19.8 L14.4 19.8"/>
          </g>
        </svg>
        <div class="qr" id="qr" aria-hidden="true"></div>
      </div>
    </div>
  </div>

</article>

<script>
  /* ===== 页脚条形码（确定性伪随机，仅装饰） ===== */
  (function(){
    var svg = document.getElementById('barcode');
    var ns = 'http://www.w3.org/2000/svg';
    var x = 0, seed = 800;
    function rnd(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    while (x < 196) {
      var w = 1 + Math.floor(rnd() * 3);          // 条宽 1~3
      var gap = 1 + Math.floor(rnd() * 2);        // 空宽 1~2
      if (x + w > 196) w = 196 - x;
      var r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', x); r.setAttribute('y', 0);
      r.setAttribute('width', w); r.setAttribute('height', 15);
      r.setAttribute('fill', '#000');
      svg.appendChild(r);
      x += w + gap;
    }
  })();

  /* ===== 页脚二维码样式方块（确定性伪随机，仅装饰，不可扫描） ===== */
  (function(){
    var box = document.getElementById('qr');
    var n = 25, cell = 100 / n, seed = 800800;
    function rnd(){ seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed % 1000) / 1000; }
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    // 三个定位角
    function finder(fx, fy){
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      var outer = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      outer.setAttribute('x', fx); outer.setAttribute('y', fy);
      outer.setAttribute('width', cell * 7); outer.setAttribute('height', cell * 7);
      outer.setAttribute('fill', '#000');
      var mid = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      mid.setAttribute('x', fx + cell); mid.setAttribute('y', fy + cell);
      mid.setAttribute('width', cell * 5); mid.setAttribute('height', cell * 5);
      mid.setAttribute('fill', '#fff');
      var inner = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      inner.setAttribute('x', fx + cell * 2); inner.setAttribute('y', fy + cell * 2);
      inner.setAttribute('width', cell * 3); inner.setAttribute('height', cell * 3);
      inner.setAttribute('fill', '#000');
      g.appendChild(outer); g.appendChild(mid); g.appendChild(inner);
      svg.appendChild(g);
    }
    function inFinder(c, r){
      return (c < 8 && r < 8) || (c > n - 9 && r < 8) || (c < 8 && r > n - 9);
    }
    for (var r = 0; r < n; r++){
      for (var c = 0; c < n; c++){
        if (inFinder(c, r)) continue;
        if (rnd() < 0.46){
          var rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          rect.setAttribute('x', c * cell); rect.setAttribute('y', r * cell);
          rect.setAttribute('width', cell + 0.05); rect.setAttribute('height', cell + 0.05);
          rect.setAttribute('fill', '#000');
          svg.appendChild(rect);
        }
      }
    }
    finder(0, 0);
    finder(100 - cell * 7, 0);
    finder(0, 100 - cell * 7);
    box.appendChild(svg);
  })();
</script>

</body>
</html>
