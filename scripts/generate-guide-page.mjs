// ------------------------------------------------------------------
// 「コンタクトレンズの選び方の目安」ページ(docs-root/erabikata/index.html)を作る。
// 文章はこのファイルの中に書いてある。各ケースの候補商品と値段は、
// 仕様(products.config.mjs)と毎日の価格(data.json)からビルドのたびに選び直す。
// ------------------------------------------------------------------

import { writeFile, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { products } from "./products.config.mjs";
import { articles } from "./articles.config.mjs";
import {
  renderTopStrip,
  renderSiteHeader,
  renderSiteFooter,
  renderHeadAssets,
  readProductData,
  productNameHtml,
  typeLabelOf,
  TYPE_ORDER,
  TYPE_COLORS,
} from "./lib/layout.mjs";
import { renderAdvisor } from "./lib/advisor.mjs";
import { computePriceDrops, renderRecentDropsBox } from "./lib/price-drops.mjs";
import { todayJstDateString } from "./lib/common.mjs";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");
const OUT_DIR = path.join(ROOT, "docs-root", "erabikata");
const URL = "https://newmediagallery.org/erabikata/";
const TITLE = "コンタクトレンズの選び方の目安｜酸素透過率・含水率・素材・UVカットの見方";
const DESCRIPTION =
  "1日使い捨てコンタクトレンズを、酸素透過率・含水率・素材・UVカットの4つの数字でどう選べばいいかを、使い方別にまとめました。候補の商品と本日の最安値も毎日更新しています。";

const nameOf = (p) => p.shortName || p.siteName.replace(/\s*最安値.*$/, "");

function rows() {
  return products.map((p) => {
    const d = readProductData(ROOT, p);
    const s = p.specs || {};
    return {
      p,
      type: typeLabelOf(p),
      per: d && d.overallBest && typeof d.overallBest.rawUnitPrice === "number" ? Math.round(d.overallBest.rawUnitPrice) : null,
      dk: s.dk ?? 0,
      water: s.water ?? 99,
      uv: s.uv === true,
      sh: /シリコーンハイドロゲル/.test(s.material || ""),
    };
  });
}

// ケースごとの「タイプ別のいちばん手前の候補」
const CASES = [
  {
    id: "c-long",
    title: "1日10時間以上つける・夕方に目が疲れる",
    body: "<p>つけている時間が長いほど、黒目(角膜)に届く酸素が少ない状態も長く続きます。こうした使い方なら、酸素透過率の高いレンズを優先するのが基本です。シリコーンハイドロゲル素材のレンズが中心になります。</p>",
    key: "酸素透過率",
    sort: (a, b) => b.dk - a.dk,
    show: (r) => `酸素透過率 ${r.dk}`,
  },
  {
    id: "c-dry",
    title: "エアコンの部屋で乾きやすい・ドライアイ気味",
    body: "<p>含水率が低めのレンズや、シリコーンハイドロゲル素材のレンズは、乾燥した場所でも乾きにくい傾向があるとされています。ただし、乾きやすさはレンズ表面の加工や目へのなじみ方でも変わるので、数字は目安として使ってください。</p>",
    key: "素材・含水率",
    sort: (a, b) => (b.sh - a.sh) || (a.water - b.water),
    show: (r) => `${r.sh ? "シリコーンハイドロゲル・" : ""}含水率 ${r.water}%`,
  },
  {
    id: "c-price",
    title: "つける時間が短い・値段をいちばん重視したい",
    body: "<p>週に数日だけ、または1日数時間だけつける方は、酸素透過率の差の影響が小さくなります。つけ心地と1枚あたりの値段で選んでも問題になりにくい使い方です。毎日長くつける方が値段だけで選ぶ場合は、酸素透過率とのかね合いも考えてください。</p>",
    key: "本日の1枚あたり",
    sort: (a, b) => (a.per ?? 1e9) - (b.per ?? 1e9),
    show: () => "",
  },
  {
    id: "c-uv",
    title: "外にいる時間が長い・紫外線が気になる",
    body: "<p>UVカット付きのレンズを選びます。ただ、レンズがおおうのは黒目の部分だけなので、目のまわりも含めた紫外線対策は、サングラスや帽子が中心です。UVカットは「付いていればより安心」くらいに考えてください。</p>",
    key: "UVカット付きの中で酸素透過率",
    filter: (r) => r.uv,
    sort: (a, b) => b.dk - a.dk,
    show: (r) => `UVカットあり・酸素透過率 ${r.dk}`,
  },
];

function renderCase(c, all) {
  const cells = TYPE_ORDER.map((type) => {
    const list = all.filter((r) => r.type === type && (!c.filter || c.filter(r))).sort(c.sort).slice(0, 2);
    const items = list
      .map(
        (r) => `<a class="g-pick" href="/${r.p.slug}/"><span class="g-pick-n">${productNameHtml(nameOf(r.p))}</span>${c.show(r) ? `<span class="g-pick-s">${c.show(r)}</span>` : ""}${r.per !== null ? `<span class="g-pick-p">本日1枚 <b>${r.per}</b>円〜</span>` : ""}</a>`
      )
      .join("");
    return `<div class="g-col"><p class="g-col-h" style="background:${TYPE_COLORS[type]}">${type}</p>${items || '<p class="g-none">該当なし</p>'}</div>`;
  }).join("");
  return `<div class="g-case" id="${c.id}">
<h3>${c.title}</h3>
${c.body}
<p class="g-key">「${c.key}」で選んだ候補(タイプ別に2つまで)</p>
<div class="g-cols">${cells}</div>
</div>`;
}

function renderSidebar() {
  const typeLinks = TYPE_ORDER.map((type) => {
    const a = articles.find((x) => x.navLabel.startsWith(type));
    return `<a class="side-link" href="${a ? `/hikaku/${a.slug}/` : "/#list"}"><span><span class="side-dot" style="background:${TYPE_COLORS[type]}"></span>${type}ワンデーの比較</span><span>›</span></a>`;
  }).join("\n");
  return `<nav class="side-box" aria-label="このページの目次">
<p class="side-h">このページの目次</p>
<a class="side-link" href="#s-numbers">4つの数字の見方<span>›</span></a>
<a class="side-link" href="#s-cases">使い方別の選び方<span>›</span></a>
<a class="side-link" href="#s-fit">数字より大事なこと<span>›</span></a>
<a class="side-link" href="#s-steps">選ぶ手順<span>›</span></a>
</nav>
${renderRecentDropsBox({ drops: computePriceDrops({ products, root: ROOT, today: todayJstDateString() }) })}
<nav class="side-box" aria-label="タイプ別">
<p class="side-h">タイプ別に比べる</p>
${typeLinks}
<a class="side-more" href="/#spec">全商品のスペック比較表 →</a>
</nav>
<div class="side-exp"><p class="side-h">運営者の体験</p><div>運営者は、メダリストワンデープラスを長年愛用しています。<br><a href="/medalist-saiyasu/#s-exp" style="font-weight:700">体験談を読む →</a></div></div>
<div class="side-note">このページは一般的な選び方の目安です。目の状態に合うかどうかは、眼科で検査を受けて確かめてください。</div>`;
}

export async function generateGuidePage() {
  const all = rows();
  const html = `<!doctype html>
<html lang="ja">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-GQCW2NT4GB"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-GQCW2NT4GB');
</script>
<title>${TITLE}</title>
<meta name="description" content="${DESCRIPTION}" />
<link rel="canonical" href="${URL}" />
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<meta property="og:type" content="article" />
<meta property="og:title" content="${TITLE}" />
<meta property="og:description" content="${DESCRIPTION}" />
<meta property="og:url" content="${URL}" />
<meta name="twitter:card" content="summary" />
${renderHeadAssets()}
</head>
<body class="site">

${renderTopStrip("")}
${renderSiteHeader()}

<nav class="site-crumb" aria-label="パンくずリスト"><div class="site-inner"><a href="/">トップ</a><span class="sep">›</span><span>選び方の目安</span></div></nav>

<section class="p-band a-band">
<div class="site-inner">
  <div class="p-band-text">
    <span class="p-tag" style="color:#1A63AD">コラム・選び方</span>
    <h1>コンタクトレンズの選び方の目安</h1>
    <p class="p-band-sub">酸素透過率・含水率・素材・UVカットの4つの数字を、使い方に合わせてどう見ればいいかをまとめました。</p>
  </div>
</div>
</section>

<div class="site-body">
<main class="site-main">

  <section class="sec guide-text" id="s-answer">
    <h2 class="sec-h">先に結論</h2>
    <div class="best-box"><p>全員に当てはまる「いちばん良いレンズ」はありません。合うレンズは、<strong>1日につける時間</strong>、<strong>乾きやすさなど目の状態</strong>、<strong>過ごす場所</strong>で変わります。数字で候補を2〜3個にしぼり、眼科でお試しのレンズをつけて、いちばん楽だったものを選ぶのが、いちばん確実な選び方です。</p><a class="btn-orange" href="#" data-adv-open>質問に答えて候補を探す →</a></div>
    <figure class="photo-fig"><img src="/images/photo-lenses-pair.jpg" width="1200" height="675" alt="2枚のコンタクトレンズのイメージ" loading="lazy" /></figure>
  </section>

  <section class="sec guide-text" id="s-numbers">
    <h2 class="sec-h">4つの数字の見方</h2>
    <h3>酸素透過率(Dk/t):高いほど黒目に酸素が届きやすい</h3>
    <p>黒目の表面(角膜)には血管がなく、必要な酸素の多くを涙を通して空気から取り込んでいます。レンズをつけている間は、レンズを通り抜けた酸素しか届かないため、酸素透過率はレンズ選びの大事な目安です。4つの中で、数字の上では「高いほど良い」と言える唯一の項目です。当サイトの商品では、17.6〜156まで大きな差があります。</p>
    <figure class="g-fig"><a href="img/oxygen.svg" target="_blank" rel="noopener"><img src="img/oxygen.svg" width="760" height="400" alt="酸素透過率が低いレンズと高いレンズで、角膜に届く酸素の量が違うことを示した図" loading="lazy" /></a><figcaption>酸素透過率が高いレンズほど、角膜まで酸素が届きやすい<span class="g-zoom">(図を押すと大きく表示します)</span></figcaption></figure>
    <h3>含水率:高ければ良いわけではない</h3>
    <p>含水率は、レンズに含まれる水分の割合です。高いレンズはやわらかく、つけた直後のうるおい感は出やすい一方で、エアコンの効いた部屋などでは水分が蒸発しやすいとされています。レンズの水分が減ると、目の表面の涙を吸い上げることもあります。含水率が50%より低い「低含水」のレンズは、もともとの水分が少ないぶん蒸発する量も少なく、乾きにくい傾向があります。</p>
    <figure class="g-fig"><a href="img/water.svg" target="_blank" rel="noopener"><img src="img/water.svg" width="760" height="400" alt="含水率が高いレンズは水分が蒸発しやすく、低いレンズは蒸発が少ないことを示した図" loading="lazy" /></a><figcaption>乾燥した部屋では、含水率の高いレンズほど水分が蒸発しやすい<span class="g-zoom">(図を押すと大きく表示します)</span></figcaption></figure>
    <h3>素材:シリコーンハイドロゲルかどうか</h3>
    <p>従来の素材は、水分を通して酸素を運ぶため、含水率が低いと酸素を通しにくくなります。シリコーンハイドロゲルは、素材そのものが酸素を通すので、含水率が低くても酸素をよく通せるのが特徴です。最近の高価格帯のワンデーの多くがこの素材です。ただ、レンズがやや硬めに感じる人もいて、つけ心地の好みは分かれます。</p>
    <h3>UVカット:あれば得、くらいの位置づけ</h3>
    <p>レンズがおおうのは黒目の部分だけです。紫外線対策の中心はサングラスや帽子で、UVカットは「付いていればより安心」くらいに考えるのが現実的です。</p>
  </section>

  <section class="sec guide-text" id="s-cases">
    <h2 class="sec-h">使い方別の選び方</h2>
    <p class="sec-lead">候補の商品と1枚あたりの値段は、毎日調べている最新の価格をもとにしています。</p>
    <figure class="g-fig"><a href="img/chart.svg" target="_blank" rel="noopener"><img src="img/chart.svg" width="760" height="430" alt="1日10時間以上つける人は酸素透過率、乾きやすい人は含水率と素材、時間が短い人は値段、外にいる時間が長い人はUVカットを見る、という早見図" loading="lazy" /></a><figcaption>使い方別に、重視したい数字の早見図<span class="g-zoom">(図を押すと大きく表示します)</span></figcaption></figure>
${CASES.map((c) => renderCase(c, all)).join("\n")}
  </section>

  <section class="sec guide-text" id="s-fit">
    <h2 class="sec-h">数字より大事なこと</h2>
    <figure class="photo-fig"><img src="/images/photo-insert.jpg" width="1200" height="675" alt="鏡を見ながらコンタクトレンズをつける女性のイメージ" loading="lazy" /></figure>
    <p>実際のつけ心地をいちばん左右するのは、ベースカーブ(BC)や直径(DIA)が自分の目に合っているか、いわゆるフィッティングです。涙の量や目の形との相性も大きく影響します。カタログの数字が優れていても、合わないレンズは乾いたり、ずれたり、見え方が安定しなかったりします。乱視用はレンズの向きが安定するか、遠近両用は遠く・手元の見え方が自分に合うかも、つけてみないとわかりません。</p>
  </section>

  <section class="sec guide-text" id="s-steps">
    <h2 class="sec-h">選ぶ手順</h2>
    <p>まず、自分に必要なレンズのタイプを確かめましょう。処方箋やいま使っているレンズの箱に書かれた記号でわかります。</p>
    <figure class="g-fig"><a href="img/rx.svg" target="_blank" rel="noopener"><img src="img/rx.svg" width="760" height="420" alt="コンタクトレンズの処方箋や箱に書かれたBC・PWR・DIA・CYL・AX・ADDの意味を説明した図。CYLとAXがあれば乱視用、ADDがあれば遠近両用" loading="lazy" /></a><figcaption>処方箋・箱の記号の読み方(数字は説明用の例です)<span class="g-zoom">(図を押すと大きく表示します)</span></figcaption></figure>
    <ol class="g-steps">
      <li><strong>使い方を決める</strong><span>1日に何時間つけるか、乾きや疲れが気になるか、外にいる時間が長いかを考えます。</span></li>
      <li><strong>数字で候補を2〜3個にしぼる</strong><span>上の「使い方別の選び方」や<a href="/#spec">スペック比較表</a>を使います。</span></li>
      <li><strong>眼科でお試しのレンズをつける</strong><span>度数・ベースカーブを確かめ、いちばん楽だったものを選びます。</span></li>
      <li><strong>決めたレンズを、いちばん安い買い方で買い続ける</strong><span>各商品のページで、ショップ別・箱数別の最安値を毎日更新しています。</span></li>
    </ol>
  </section>

</main>

<aside class="site-side">
${renderSidebar()}
</aside>
</div>

${renderSiteFooter(products)}

${renderAdvisor(products, ROOT)}

</body>
</html>
`;
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(path.join(OUT_DIR, "index.html"), html, "utf-8");
  // 説明図(docs-template/illust/*.svg)をページの img フォルダーへコピー
  await mkdir(path.join(OUT_DIR, "img"), { recursive: true });
  for (const name of ["oxygen", "water", "chart", "rx"]) {
    await copyFile(path.join(ROOT, "docs-template", "illust", `${name}.svg`), path.join(OUT_DIR, "img", `${name}.svg`));
  }
  // このページと運営者情報を検索エンジンに知らせるための sitemap
  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${URL}</loc><lastmod>${today}</lastmod></url>
  <url><loc>https://newmediagallery.org/about/</loc></url>
</urlset>
`;
  await writeFile(path.join(OUT_DIR, "sitemap.xml"), sm, "utf-8");
  console.log("[info] 選び方の目安ページを生成しました: /erabikata/");
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
  generateGuidePage().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
